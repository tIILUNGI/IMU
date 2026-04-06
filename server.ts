import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = 3000;
const db = new Database("toknow.db");
const SECRET_KEY = process.env.JWT_SECRET || "toknow-secret-key";

app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Auth Middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, SECRET_KEY, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Logging Middleware
const logAction = (userId: number | null, entityId: number | null, action: string, details: string) => {
  db.prepare("INSERT INTO history (user_id, entity_id, action, details) VALUES (?, ?, ?, ?)").run(userId, entityId, action, details);
};

// Auth Routes
app.post("/api/auth/login", async (req: any, res: any) => {
  const { username, password } = req.body;
  const user: any = db.prepare("SELECT * FROM users WHERE username = ?").get(username);

  if (user && await bcrypt.compare(password, user.password)) {
    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET_KEY, { expiresIn: '8h' });

    // Auto-check for expiring approvals upon login
    checkExpiringApprovals();

    res.json({ token, user: { id: user.id, username: user.username, name: user.name, role: user.role } });
  } else {
    res.status(401).json({ message: "Credenciais inválidas" });
  }
});

app.get("/api/auth/me", authenticateToken, (req: any, res) => {
  const user: any = db.prepare("SELECT id, username, name, role, email FROM users WHERE id = ?").get(req.user.id);
  res.json(user);
});

// Entities CRUD
app.get("/api/entities", authenticateToken, (req, res) => {
  const { type, status } = req.query;
  let query = "SELECT * FROM entities";
  const params: any[] = [];

  if (type || status) {
    query += " WHERE";
    if (type) {
      query += " entity_type = ?";
      params.push(type);
    }
    if (status) {
      if (type) query += " AND";
      query += " status = ?";
      params.push(status);
    }
  }

  const entities = db.prepare(query).all(...params);
  res.json(entities);
});

app.get("/api/entities/:id", authenticateToken, (req, res) => {
  const entity = db.prepare("SELECT * FROM entities WHERE id = ?").get(req.params.id);
  if (!entity) return res.status(404).json({ message: "Entidade não encontrada" });

  const documents = db.prepare("SELECT * FROM documents WHERE entity_id = ?").all(req.params.id);

  res.json({ ...entity, documents });
});

app.post("/api/entities", authenticateToken, (req: any, res) => {
  const entityData = req.body;
  const columns = Object.keys(entityData).filter(key =>
    !['contacts', 'addresses', 'documents'].includes(key)
  );

  const placeholders = columns.map(() => "?").join(", ");
  const sql = `INSERT INTO entities (${columns.join(", ")}) VALUES (${placeholders})`;
  const values = columns.map(key => entityData[key]);

  const result = db.prepare(sql).run(...values);
  const entityId = result.lastInsertRowid;

  logAction(req.user.id, Number(entityId), "CREATE", `Created entity: ${entityData.name}`);

  res.status(201).json({ id: entityId });
});

app.put("/api/entities/:id", authenticateToken, (req: any, res) => {
  const entityId = req.params.id;
  const entityData = req.body;
  const columns = Object.keys(entityData).filter(key =>
    !['contacts', 'addresses', 'documents', 'id', 'created_at', 'updated_at'].includes(key)
  );

  const setClause = columns.map(col => `${col} = ?`).join(", ");
  const sql = `UPDATE entities SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
  const values = [...columns.map(key => entityData[key]), entityId];

  db.prepare(sql).run(...values);

  logAction(req.user.id, Number(entityId), "UPDATE", `Updated entity fields: ${columns.join(", ")}`);

  res.json({ message: "Entidade atualizada com sucesso" });
});

// Document Upload
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

app.post("/api/entities/:id/documents", authenticateToken, upload.single('file'), (req: any, res) => {
  if (!req.file) return res.status(400).json({ message: "Nenhum arquivo enviado" });

  const { name, type } = req.body;
  const url = `/uploads/${req.file.filename}`;

  const result = db.prepare("INSERT INTO documents (entity_id, name, type, url) VALUES (?, ?, ?, ?)")
    .run(req.params.id, name || req.file.originalname, type || 'Other', url);

  logAction(req.user.id, Number(req.params.id), "UPLOAD", `Uploaded document: ${name || req.file.originalname}`);

  res.status(201).json({ id: result.lastInsertRowid, url });
});

app.use('/uploads', express.static(uploadDir));

app.get("/api/entities/:id/history", authenticateToken, (req, res) => {
  const history = db.prepare(`
    SELECT h.*, u.name as user_name
    FROM history h
    LEFT JOIN users u ON h.user_id = u.id
    WHERE h.entity_id = ?
    ORDER BY h.timestamp DESC
  `).all(req.params.id);
  res.json(history);
});

// Criteria
app.get("/api/criteria", authenticateToken, (req, res) => {
  const { entity_type, process_type, evaluation_type } = req.query;
  let query = "SELECT * FROM criteria WHERE is_active = 1";
  const params: any[] = [];

  if (entity_type) { query += " AND (entity_type = ? OR entity_type IS NULL)"; params.push(entity_type); }
  if (process_type) { query += " AND process_type = ?"; params.push(process_type); }
  if (evaluation_type) { query += " AND evaluation_type = ?"; params.push(evaluation_type); }

  query += " ORDER BY display_order ASC";
  const criteria = db.prepare(query).all(...params);
  res.json(criteria);
});

// Processes
app.get("/api/processes", authenticateToken, (req, res) => {
  const processes = db.prepare(`
    SELECT p.*, e.name as entity_name, u.name as opener_name
    FROM processes p
    LEFT JOIN entities e ON p.entity_id = e.id
    LEFT JOIN users u ON p.opener_id = u.id
    ORDER BY p.created_at DESC
  `).all();
  res.json(processes);
});

app.post("/api/processes", authenticateToken, (req: any, res) => {
  const { entity_id, type, priority, area, justification } = req.body;
  const process_number = `PROC-${Date.now()}`;

  const result = db.prepare(`
    INSERT INTO processes (process_number, entity_id, type, status, priority, area, justification, opener_id)
    VALUES (?, ?, ?, 'Draft', ?, ?, ?, ?)
  `).run(process_number, entity_id, type, priority, area, justification, req.user.id);

  const processId = result.lastInsertRowid;

  // Auto-populate criteria
  const entity = db.prepare("SELECT entity_type FROM entities WHERE id = ?").get(entity_id) as any;
  const criteria = db.prepare("SELECT id FROM criteria WHERE (entity_type = ? OR entity_type IS NULL) AND process_type = ?").all(entity.entity_type, type);

  const insertPC = db.prepare("INSERT INTO process_criteria (process_id, criteria_id) VALUES (?, ?)");
  for (const c of criteria as any[]) {
    insertPC.run(processId, c.id);
  }

  res.status(201).json({ id: processId, process_number });
});

app.get("/api/processes/:id", authenticateToken, (req, res) => {
  const process = db.prepare(`
    SELECT p.*, e.name as entity_name
    FROM processes p
    JOIN entities e ON p.entity_id = e.id
    WHERE p.id = ?
  `).get(req.params.id);

  if (!process) return res.status(404).json({ message: "Processo não encontrado" });

  const criteria = db.prepare(`
    SELECT pc.*, c.name, c.description, c.weight, c.max_score
    FROM process_criteria pc
    JOIN criteria c ON pc.criteria_id = c.id
    WHERE pc.process_id = ?
  `).all(req.params.id);

  res.json({ ...process, criteria });
});

app.put("/api/processes/:id/score", authenticateToken, (req, res) => {
  const { scores } = req.body;
  const updatePC = db.prepare("UPDATE process_criteria SET score = ?, evidence = ?, comments = ? WHERE process_id = ? AND criteria_id = ?");

  for (const s of scores) {
    updatePC.run(s.score, s.evidence, s.comments, req.params.id, s.criteria_id);
  }

  const results = db.prepare(`
    SELECT pc.score, c.weight, c.max_score
    FROM process_criteria pc
    JOIN criteria c ON pc.criteria_id = c.id
    WHERE pc.process_id = ?
  `).all(req.params.id) as any[];

  let totalScore = 0;
  let totalWeight = 0;
  let maxPossible = 0;

  results.forEach(r => {
    if (r.score !== null) {
      totalScore += (r.score * r.weight);
      totalWeight += r.weight;
      maxPossible += (r.max_score * r.weight);
    }
  });

  const percentage = maxPossible > 0 ? (totalScore / maxPossible) * 100 : 0;

  let classification = "Reprovado";
  if (percentage >= 90) classification = "Aprovado";
  else if (percentage >= 75) classification = "Aprovado com observação";
  else if (percentage >= 60) classification = "Condicionado";

  db.prepare("UPDATE processes SET result_score = ?, result_percentage = ?, classification = ? WHERE id = ?")
    .run(totalScore, percentage, classification, req.params.id);

  res.json({ percentage, classification });
});

app.post("/api/processes/:id/submit", authenticateToken, (req, res) => {
  db.prepare("UPDATE processes SET status = 'In Approval' WHERE id = ?").run(req.params.id);
  res.json({ message: "Processo submetido para aprovação" });
});

// Evaluations
app.post("/api/evaluations", authenticateToken, (req: any, res) => {
  const { entity_id, type, period, product_service, unit, responses } = req.body;

  const result = db.prepare(`
    INSERT INTO evaluations (entity_id, type, period, product_service, unit, evaluator_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(entity_id, type, period, product_service, unit, req.user.id);

  const evaluationId = result.lastInsertRowid;

  const insertResponse = db.prepare(`
    INSERT INTO evaluation_responses (evaluation_id, group_name, criterion_name, score, observation)
    VALUES (?, ?, ?, ?, ?)
  `);

  let totalScore = 0;
  let count = 0;

  for (const r of responses) {
    insertResponse.run(evaluationId, r.group_name, r.criterion_name, r.score, r.observation);
    totalScore += r.score;
    count++;
  }

  const average = count > 0 ? totalScore / count : 0;
  const percentage = (average / 5) * 100;

  let classification = "Crítico";
  if (percentage >= 90) classification = "Excelente";
  else if (percentage >= 75) classification = "Bom";
  else if (percentage >= 60) classification = "Satisfatório";
  else if (percentage >= 40) classification = "Insatisfatório";

  db.prepare("UPDATE evaluations SET overall_score = ?, percentage = ?, classification = ? WHERE id = ?")
    .run(average, percentage, classification, evaluationId);

  res.status(201).json({ id: evaluationId, percentage, classification });
});

app.get("/api/evaluations", authenticateToken, (req, res) => {
  const { entity_id, type } = req.query;
  let query = `
    SELECT ev.*, e.name as entity_name, u.name as evaluator_name
    FROM evaluations ev
    JOIN entities e ON ev.entity_id = e.id
    LEFT JOIN users u ON ev.evaluator_id = u.id
  `;
  const params: any[] = [];
  if (entity_id || type) {
    query += " WHERE";
    if (entity_id) { query += " ev.entity_id = ?"; params.push(entity_id); }
    if (type) { if (entity_id) query += " AND"; query += " ev.type = ?"; params.push(type); }
  }

  const evs = db.prepare(query).all(...params);
  res.json(evs);
});

// Notifications
app.get("/api/notifications", authenticateToken, (req: any, res) => {
  const notifications = db.prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC").all(req.user.id);
  res.json(notifications);
});

app.post("/api/notifications/:id/read", authenticateToken, (req, res) => {
  db.prepare("UPDATE notifications SET is_read = 1 WHERE id = ?").run(req.params.id);
  res.sendStatus(200);
});

const checkExpiringApprovals = () => {
  const users = db.prepare("SELECT id FROM users").all() as any[];
  const expiring = db.prepare(`
    SELECT p.id, p.process_number, p.validity_date, e.name as entity_name
    FROM processes p
    JOIN entities e ON p.entity_id = e.id
    WHERE p.status = 'Approved'
    AND p.validity_date IS NOT NULL
    AND date(p.validity_date) <= date('now', '+30 days')
  `).all() as any[];

  for (const proc of expiring) {
    for (const user of users) {
      const message = `O processo ${proc.process_number} (${proc.entity_name}) expira em ${proc.validity_date}`;
      const exists = db.prepare("SELECT id FROM notifications WHERE user_id = ? AND message = ?").get(user.id, message);
      if (!exists) {
        db.prepare("INSERT INTO notifications (user_id, message, type) VALUES (?, ?, 'Alert')").run(user.id, message);
      }
    }
  }
};

// Dashboard & Reports
app.get("/api/reports/dashboard", authenticateToken, (req, res) => {
  checkExpiringApprovals();
  const stats = {
    totals: {
      suppliers: db.prepare("SELECT COUNT(*) as count FROM entities WHERE entity_type = 'Supplier'").get(),
      clients: db.prepare("SELECT COUNT(*) as count FROM entities WHERE entity_type = 'Client'").get(),
      processes_pending: db.prepare("SELECT COUNT(*) as count FROM processes WHERE status IN ('In Analysis', 'In Approval', 'Submitted')").get(),
      approved: db.prepare("SELECT COUNT(*) as count FROM processes WHERE status = 'Approved'").get(),
      rejected: db.prepare("SELECT COUNT(*) as count FROM processes WHERE status = 'Rejected'").get(),
      eval_pending: db.prepare("SELECT COUNT(*) as count FROM processes WHERE type = 'Evaluation' AND status != 'Closed'").get(),
      reeval_pending: db.prepare("SELECT COUNT(*) as count FROM processes WHERE type = 'Reevaluation' AND status != 'Closed'").get(),
      critical_suppliers: db.prepare("SELECT COUNT(*) as count FROM entities WHERE entity_type = 'Supplier' AND final_risk_rating = 'High'").get(),
      low_perf_clients: db.prepare("SELECT COUNT(*) as count FROM evaluations ev JOIN entities e ON ev.entity_id = e.id WHERE e.entity_type = 'Client' AND ev.percentage < 60").get()
    },
    indices: {
      avg_client_satisfaction: db.prepare("SELECT AVG(percentage) as avg FROM evaluations WHERE type = 'Satisfaction'").get(),
      avg_supplier_performance: db.prepare("SELECT AVG(percentage) as avg FROM evaluations WHERE type = 'Performance'").get()
    },
    monthly_evolution: db.prepare(`
      SELECT strftime('%Y-%m', created_at) as month, COUNT(*) as count
      FROM processes
      GROUP BY month
      ORDER BY month DESC
      LIMIT 12
    `).all()
  };
  res.json(stats);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
