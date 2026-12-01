<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button router-link="/home" class="home-button" aria-label="Volver al inicio">
            <ion-icon :icon="homeOutline" slot="start" aria-hidden="true" />
            Inicio
          </ion-button>
        </ion-buttons>
        <ion-title>Cursos</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="course-content">
      <main class="page-shell">
        <section class="page-heading">
          <div>
            <p class="eyebrow">GESTIÓN ACADÉMICA</p>
            <h1>Directorio de cursos</h1>
            <p class="subtitle">Organiza los cursos y sus paralelos.</p>
          </div>
        </section>

        <section class="add-course-panel" aria-label="Agregar cursos">
          <div class="action-copy">
            <span class="action-icon">
              <ion-icon :icon="addCircleOutline" aria-hidden="true" />
            </span>
            <div>
              <h2>¿Nuevo curso?</h2>
              <p>Registra el curso y selecciona su paralelo.</p>
            </div>
          </div>
          <ion-button
            class="add-button"
            :class="{ 'is-open': showForm }"
            @click="toggleForm"
          >
            <ion-icon
              :icon="showForm ? closeOutline : addCircleOutline"
              slot="start"
              aria-hidden="true"
            />
            {{ showForm ? 'Cerrar formulario' : 'Agregar curso' }}
          </ion-button>
        </section>

        <form v-if="showForm" class="course-form" @submit.prevent="addCourse">
          <div class="form-heading">
            <span class="form-icon">
              <ion-icon :icon="schoolOutline" aria-hidden="true" />
            </span>
            <div>
              <h2>Nuevo curso</h2>
              <p>Selecciona el grado, nivel y paralelo correspondiente.</p>
            </div>
          </div>

          <div class="form-fields">
            <ion-select
              v-model="newCourse.grade"
              fill="outline"
              label="Curso"
              label-placement="stacked"
              name="course-grade"
              placeholder="Selecciona un curso"
              interface="popover"
              required
            >
              <ion-select-option v-for="grade in grades" :key="grade" :value="grade">
                {{ grade }}
              </ion-select-option>
            </ion-select>
            <ion-select
              v-model="newCourse.parallel"
              fill="outline"
              label="Paralelo"
              label-placement="stacked"
              name="course-parallel"
              placeholder="Selecciona un paralelo"
              interface="popover"
              required
            >
              <ion-select-option v-for="parallel in parallels" :key="parallel" :value="parallel">
                {{ parallel }}
              </ion-select-option>
            </ion-select>
            <div class="level-field">
              <span class="level-label">Nivel</span>
              <div class="level-options" role="group" aria-label="Seleccionar nivel">
                <ion-button
                  type="button"
                  class="level-button"
                  :class="{ 'is-selected': newCourse.level === 'Primaria' }"
                  :aria-pressed="newCourse.level === 'Primaria'"
                  @click="newCourse.level = 'Primaria'"
                >
                  Primaria
                </ion-button>
                <ion-button
                  type="button"
                  class="level-button"
                  :class="{ 'is-selected': newCourse.level === 'Secundaria' }"
                  :aria-pressed="newCourse.level === 'Secundaria'"
                  @click="newCourse.level = 'Secundaria'"
                >
                  Secundaria
                </ion-button>
              </div>
            </div>
          </div>

          <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
          <ion-button class="submit-button" type="submit">
            <ion-icon :icon="checkmarkOutline" slot="start" aria-hidden="true" />
            Registrar curso
          </ion-button>
        </form>

        <section class="directory">
          <div class="directory-heading">
            <div>
              <h2>Cursos</h2>
              <p>{{ courseCountLabel }}</p>
            </div>
          </div>

          <div v-if="courses.length === 0" class="empty-state">
            <span class="empty-icon">
              <ion-icon :icon="schoolOutline" aria-hidden="true" />
            </span>
            <h3>Aún no hay cursos</h3>
            <p>Agrega el primer curso para comenzar a organizar tus paralelos.</p>
            <ion-button class="empty-action" @click="toggleForm">
              Agregar curso
            </ion-button>
          </div>

          <div v-else class="course-grid">
            <article v-for="course in courses" :key="course.id" class="course-card">
              <div class="card-banner">
                <span>CURSO REGISTRADO</span>
                <ion-icon :icon="schoolOutline" aria-hidden="true" />
              </div>
              <div class="card-content">
                <div class="course-identity">
                  <span class="course-avatar">
                    <ion-icon :icon="bookOutline" aria-hidden="true" />
                  </span>
                  <div class="identity-copy">
                    <h3>{{ course.grade }}</h3>
                    <span class="level-badge">{{ course.level }}</span>
                    <span class="parallel-badge">Paralelo {{ course.parallel }}</span>
                  </div>
                </div>
                <div class="card-footer">
                  <span>CURSO ACTIVO</span>
                  <ion-icon :icon="checkmarkCircle" aria-hidden="true" />
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import {
  addCircleOutline,
  bookOutline,
  checkmarkCircle,
  checkmarkOutline,
  closeOutline,
  homeOutline,
  schoolOutline,
} from 'ionicons/icons';

interface Course {
  id: string;
  grade: string;
  level: string;
  parallel: string;
}

const grades = ['1ro', '2do', '3ro', '4to', '5to', '6to'];
const levels = ['Primaria', 'Secundaria'];
const parallels = ['A', 'B', 'C', 'D'];
const courses = ref<Course[]>([]);
const showForm = ref(false);
const formError = ref('');
const nextCourseNumber = ref(1);
const newCourse = reactive({
  grade: '',
  level: '',
  parallel: '',
});

const courseCountLabel = computed(() => {
  const count = courses.value.length;
  return `${count} ${count === 1 ? 'curso registrado' : 'cursos registrados'}`;
});

function toggleForm() {
  showForm.value = !showForm.value;
  formError.value = '';
}

function addCourse() {
  if (
    !grades.includes(newCourse.grade) ||
    !levels.includes(newCourse.level) ||
    !parallels.includes(newCourse.parallel)
  ) {
    formError.value = 'Selecciona un curso, un nivel y un paralelo válido.';
    return;
  }

  courses.value.unshift({
    id: `CUR-${String(nextCourseNumber.value).padStart(4, '0')}`,
    grade: newCourse.grade,
    level: newCourse.level,
    parallel: newCourse.parallel,
  });
  nextCourseNumber.value += 1;
  newCourse.grade = '';
  newCourse.level = '';
  newCourse.parallel = '';
  formError.value = '';
  showForm.value = false;
}
</script>

<style scoped>
.course-content {
  --background: #f5f8fb;
}

.home-button {
  --background: #e6f7fa;
  --background-hover: #d3f0f5;
  --border-radius: 12px;
  --box-shadow: none;
  --color: #0891b2;
  --padding-end: 14px;
  --padding-start: 14px;
  font-weight: 600;
}

.page-shell {
  width: min(100%, 1040px);
  margin: 0 auto;
  padding: 28px 20px 48px;
}

.page-heading,
.directory-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #0891b2;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

h1,
h2,
h3,
p {
  margin-top: 0;
}

.page-heading h1 {
  margin-bottom: 6px;
  color: #173044;
  font-size: clamp(24px, 4vw, 32px);
  font-weight: 700;
}

.subtitle,
.directory-heading p,
.form-heading p,
.empty-state p {
  margin-bottom: 0;
  color: #718096;
}

.add-course-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin: 28px 0 34px;
  padding: 18px 22px;
  border: 1px solid #ccebf0;
  border-radius: 20px;
  background: linear-gradient(110deg, #e9f9fb, #f8fdfe);
}

.action-copy {
  display: flex;
  align-items: center;
  gap: 14px;
}

.action-icon {
  display: grid;
  width: 48px;
  height: 48px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 15px;
  background: #d7f2f5;
  color: #087c99;
  font-size: 23px;
}

.action-copy h2 {
  margin-bottom: 4px;
  color: #173044;
  font-size: 16px;
}

.action-copy p {
  margin-bottom: 0;
  color: #718096;
  font-size: 14px;
}

.add-button,
.submit-button {
  --background: #0891b2;
  --background-hover: #087c99;
  --border-radius: 14px;
  --box-shadow: 0 6px 15px rgba(8, 145, 178, 0.2);
  --color: #ffffff;
  font-weight: 600;
}

.add-button {
  min-height: 48px;
  margin: 0;
  --padding-end: 18px;
  --padding-start: 18px;
}

.add-button.is-open {
  --background: #dff4f7;
  --background-hover: #ccebf0;
  --box-shadow: none;
  --color: #087c99;
}

.course-form {
  margin-top: -12px;
  padding: 22px;
  border: 1px solid #dcecf0;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 8px 24px rgba(23, 48, 68, 0.06);
}

.form-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.form-icon,
.empty-icon {
  display: grid;
  width: 48px;
  height: 48px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 15px;
  background: #e6f7fa;
  color: #0891b2;
  font-size: 23px;
}

.form-heading h2 {
  margin-bottom: 4px;
  color: #173044;
  font-size: 18px;
}

.form-heading p {
  font-size: 14px;
}

.form-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.form-fields ion-select {
  --highlight-color-focused: #0891b2;
  --highlight-color-valid: #0891b2;
}

.level-field {
  grid-column: 1 / -1;
}

.level-label {
  display: block;
  margin-bottom: 8px;
  color: #465b6b;
  font-size: 14px;
  font-weight: 500;
}

.level-options {
  display: flex;
  gap: 10px;
}

.level-button {
  min-height: 42px;
  margin: 0;
  --background: #e6f7fa;
  --background-hover: #d3f0f5;
  --border-radius: 12px;
  --box-shadow: none;
  --color: #087c99;
  font-weight: 600;
}

.level-button.is-selected {
  --background: #0891b2;
  --background-hover: #087c99;
  --color: #ffffff;
}

.form-error {
  margin: 12px 0 0;
  color: #c2414b;
  font-size: 14px;
}

.submit-button {
  display: flex;
  width: fit-content;
  min-height: 46px;
  margin: 18px 0 0 auto;
  --padding-end: 18px;
  --padding-start: 18px;
}

.directory {
  margin-top: 34px;
}

.directory-heading {
  margin-bottom: 12px;
}

.directory-heading h2 {
  margin-bottom: 5px;
  color: #173044;
  font-size: 21px;
}

.directory-heading p {
  font-size: 14px;
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.course-card {
  overflow: hidden;
  border: 1px solid #e1eaf0;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 7px 20px rgba(23, 48, 68, 0.07);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.course-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 28px rgba(23, 48, 68, 0.12);
}

.card-banner {
  position: relative;
  overflow: hidden;
  display: flex;
  min-height: 78px;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  background: linear-gradient(115deg, #087c99, #16b6c4);
  color: #ffffff;
}

.card-banner::after {
  position: absolute;
  top: -34px;
  right: 34px;
  width: 110px;
  height: 110px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 50%;
  content: '';
}

.card-banner span,
.card-footer span {
  position: relative;
  z-index: 1;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.card-banner ion-icon {
  position: relative;
  z-index: 1;
  font-size: 36px;
  opacity: 0.9;
}

.card-content {
  padding: 18px 20px 16px;
}

.course-identity {
  display: flex;
  min-height: 66px;
  align-items: center;
  gap: 13px;
}

.course-avatar {
  display: grid;
  width: 58px;
  height: 58px;
  flex: 0 0 auto;
  place-items: center;
  border: 4px solid #ffffff;
  border-radius: 50%;
  background: linear-gradient(145deg, #e6f7fa, #ccebf0);
  color: #087c99;
  font-size: 23px;
  box-shadow: 0 0 0 1px #bde4eb;
}

.identity-copy {
  min-width: 0;
}

.identity-copy h3 {
  overflow-wrap: anywhere;
  margin-bottom: 7px;
  color: #173044;
  font-size: 16px;
}

.level-badge,
.parallel-badge {
  display: inline-block;
  padding: 4px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
}

.level-badge {
  margin-right: 6px;
  background: #e6f7fa;
  color: #087c99;
}

.parallel-badge {
  background: #edf8fa;
  color: #087c99;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18px;
  padding: 9px 12px;
  border-radius: 11px;
  background: #eef9f4;
  color: #07805f;
}

.card-footer span {
  letter-spacing: 0.08em;
}

.card-footer ion-icon {
  font-size: 19px;
}

.empty-state {
  display: flex;
  min-height: 250px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 20px;
  border: 1px dashed #cbd9e2;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.7);
  text-align: center;
}

.empty-icon {
  width: 58px;
  height: 58px;
  margin-bottom: 15px;
  border-radius: 18px;
  font-size: 28px;
}

.empty-state h3 {
  margin-bottom: 6px;
  color: #173044;
  font-size: 17px;
}

.empty-state p {
  font-size: 14px;
}

.empty-action {
  --background: #e6f7fa;
  --background-hover: #d3f0f5;
  --border-radius: 12px;
  --box-shadow: none;
  --color: #087c99;
  font-weight: 600;
}

@media (max-width: 640px) {
  .page-shell {
    padding: 22px 14px 36px;
  }

  .add-course-panel {
    align-items: stretch;
    flex-direction: column;
    margin: 22px 0 30px;
    padding: 16px;
  }

  .add-button {
    width: 100%;
  }

  .course-form {
    padding: 18px 14px;
  }

  .form-fields,
  .course-grid {
    grid-template-columns: 1fr;
  }

  .level-field {
    grid-column: auto;
  }

  .level-options {
    flex-direction: column;
  }

  .level-button {
    width: 100%;
  }

  .submit-button {
    width: 100%;
    margin-top: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .course-card {
    transition: none;
  }
}
</style>
