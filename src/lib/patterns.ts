import { eq } from "drizzle-orm"
import { db } from "./db"
import { pattern, user } from "./schema"

export const getAllPatterns = async () => {
    const patterns = await db.select({ title: pattern.title, pattern: pattern.pattern, userName: user.name }).from(pattern).leftJoin(user, eq(user.id, pattern.userId))
    return patterns
}