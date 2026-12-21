import "dotenv/config";

import { app } from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);

app.listen(PORT, () => {
  console.log(
    `API running at http://localhost:${PORT}`
  );

  console.log(
    `Swagger UI: http://localhost:${PORT}/api/docs`
  );
});