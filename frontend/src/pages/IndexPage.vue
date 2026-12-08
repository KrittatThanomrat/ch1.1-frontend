<template>
  <q-page padding>
    <div class="text-h4 q-mb-md">
      Version Control + Docker Demo (Quasar)
    </div>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Student Profile (ข้อมูลจาก Express API)</div>
        <div v-if="loading" class="q-mt-md">
          <q-spinner color="primary" size="2em" />
          <span class="q-ml-sm">กำลังโหลดข้อมูล...</span>
        </div>
        <q-banner v-else-if="error" rounded class="bg-red-1 text-negative q-mt-md">
          {{ error }}
          <template #action>
            <q-btn flat color="negative" label="ลองอีกครั้ง" @click="loadStudent" />
          </template>
        </q-banner>
        <div v-else class="q-mt-md">
          <div><strong>ชื่อ-นามสกุล:</strong> {{ student.fullName }}</div>
          <div><strong>รหัสนักศึกษา:</strong> {{ student.studentId }}</div>
          <q-badge color="positive" class="q-mt-sm">{{ student.source }}</q-badge>
        </div>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Git Workflow (ตัวอย่างขั้นตอนทำงาน)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(step, index) in gitSteps" :key="index">
            <q-item-section avatar><q-badge>{{ index + 1 }}</q-badge></q-item-section>
            <q-item-section>
              <q-item-label>{{ step.title }}</q-item-label>
              <q-item-label caption>{{ step.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card class="q-mb-md">
      <q-card-section>
        <div class="text-h6">Docker Concepts (สรุปสั้น ๆ)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(item, index) in dockerItems" :key="index">
            <q-item-section>
              <q-item-label>{{ item.title }}</q-item-label>
              <q-item-label caption>{{ item.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>

    <q-card>
      <q-card-section>
        <div class="text-h6">Docker Quick Reference (คำสั่งที่ใช้บ่อย)</div>
        <q-list bordered separator class="q-mt-sm">
          <q-item v-for="(command, index) in dockerCommands" :key="index">
            <q-item-section avatar><q-badge>{{ index + 1 }}</q-badge></q-item-section>
            <q-item-section>
              <q-item-label><code>{{ command.command }}</code></q-item-label>
              <q-item-label caption>{{ command.detail }}</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const loading = ref(true)
const error = ref('')
const student = ref({ fullName: '', studentId: '', source: '' })

async function loadStudent () {
  loading.value = true
  error.value = ''
  try {
    const response = await fetch('/api/student')
    if (!response.ok) throw new Error('ไม่สามารถโหลดข้อมูลจาก Express API ได้')
    student.value = await response.json()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการเชื่อมต่อ API'
  } finally {
    loading.value = false
  }
}

onMounted(loadStudent)

const gitSteps = [
  { title: 'สร้าง Feature Branch', detail: 'แยกงานใหม่จาก main ด้วย git switch -c feature/add-express-backend-integration' },
  { title: 'แก้ไขและตรวจสอบโค้ด', detail: 'ใช้ git status และ git diff ตรวจสอบการเปลี่ยนแปลงก่อน commit' },
  { title: 'สร้าง Commit', detail: 'ใช้ Conventional Commits เช่น feat: connect Express student API' },
  { title: 'Push Branch', detail: 'ใช้ git push -u origin feature/add-express-backend-integration' },
  { title: 'เปิด Pull Request', detail: 'เปรียบเทียบ feature branch กับ main ให้ผู้ร่วมงานตรวจสอบก่อน merge' },
]

const dockerItems = [
  { title: 'Healthcheck', detail: 'ตรวจสอบว่า Express API และ frontend พร้อมให้บริการจริงก่อนใช้งาน' },
  { title: 'Network', detail: 'frontend และ backend ติดต่อกันผ่านเครือข่าย app-network โดยใช้ชื่อ service' },
  { title: 'Volume', detail: 'backend-data เก็บ request log ให้คงอยู่แม้ container ถูกสร้างใหม่' },
  { title: 'Compose', detail: 'จัดการ frontend และ backend หลายบริการด้วย docker compose up -d --build' },
]

const dockerCommands = [
  { command: 'docker compose config', detail: 'ตรวจสอบความถูกต้องของไฟล์ Compose' },
  { command: 'docker compose up -d --build', detail: 'Build และเริ่มทุกบริการแบบเบื้องหลัง' },
  { command: 'docker compose ps', detail: 'ตรวจสอบสถานะและ health ของแต่ละ container' },
  { command: 'docker compose logs -f', detail: 'ติดตาม log ของทุกบริการ' },
  { command: 'docker compose down', detail: 'หยุดและลบ container กับ network โดยไม่ลบ volume' },
]
</script>
