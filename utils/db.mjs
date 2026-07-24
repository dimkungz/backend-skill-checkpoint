import * as pg from "pg";
const {Pool} = pg.defaults;

const connectionPool = new Pool({
    connectionString:
        "postgresql://postgres:024511262@localhost:5432/backend-skill-checkpoint"
})

export default connectionPool