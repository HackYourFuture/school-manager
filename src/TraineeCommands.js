import { loadTraineeData, saveTraineeData } from "./storage.js";

function generateId(existingIds) {
  let id = Math.floor(Math.random() * 100000);
  while (existingIds.has(id)) {
    id = Math.floor(Math.random() * 100000);
  }
  return id;
}

export async function addTrainee(params) {
  if (!params || params.length < 2) {
    throw new Error("ERROR: Must provide first and last name");
  }

  const [firstName, lastName] = params;

  const trainees = await loadTraineeData();
  const existingIds = new Set(trainees.map((t) => t.id));
  const id = generateId(existingIds);

  trainees.push({ id, firstName, lastName });
  await saveTraineeData(trainees);

  return `CREATED: ${id} ${firstName} ${lastName}`;
}