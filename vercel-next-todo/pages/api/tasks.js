let tasks = [
  { id: 1, task: "Estudar Next.js", done: false },
  { id: 2, task: "Deploy na Vercel", done: true }
];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(tasks);
  } else if (req.method === "POST") {
    const { task } = req.body;
    if (!task) {
      res.status(400).json({ error: "Campo task é obrigatório" });
      return;
    }
    const newTask = { id: tasks.length + 1, task, done: false };
    tasks.push(newTask);
    res.status(201).json(newTask);
  } else {
    res.status(405).json({ error: "Método não permitido" });
  }
}
