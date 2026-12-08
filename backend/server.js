import express from 'express'
import { mkdir, appendFile } from 'node:fs/promises'
import path from 'node:path'

const app = express()
const port = Number(process.env.PORT || 3000)
const dataDir = process.env.DATA_DIR || '/app/data'

app.use(express.json())

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'student-api' })
})

app.get('/api/student', async (_req, res, next) => {
  try {
    await mkdir(dataDir, { recursive: true })
    await appendFile(path.join(dataDir, 'requests.log'), `${new Date().toISOString()} GET /api/student\\n`)
    res.json({
      fullName: process.env.STUDENT_NAME || 'กรุณากำหนด STUDENT_NAME',
      studentId: process.env.STUDENT_ID || 'กรุณากำหนด STUDENT_ID',
      source: 'Express API',
    })
  } catch (error) {
    next(error)
  }
})

app.use((error, _req, res, _next) => {
  console.error(error)
  res.status(500).json({ message: 'Internal server error' })
})

app.listen(port, '0.0.0.0', () => {
  console.log(`Student API listening on port ${port}`)
})
