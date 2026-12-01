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
        <ion-title>Estudiantes</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="student-content">
      <main class="page-shell">
        <section class="page-heading">
          <div>
            <p class="eyebrow">GESTIÓN ACADÉMICA</p>
            <h1>Directorio estudiantil</h1>
            <p class="subtitle">Administra estudiantes y consulta sus carnets.</p>
          </div>
        </section>

        <section class="add-student-panel" aria-label="Agregar estudiantes">
          <div class="action-copy">
            <span class="action-icon">
              <ion-icon :icon="personAddOutline" aria-hidden="true" />
            </span>
            <div>
              <h2>¿Nuevo estudiante?</h2>
              <p>Registra sus datos y crea su carnet.</p>
            </div>
          </div>
          <ion-button
            class="add-button"
            :class="{ 'is-open': showForm }"
            @click="toggleForm"
          >
            <ion-icon
              :icon="showForm ? closeOutline : personAddOutline"
              slot="start"
              aria-hidden="true"
            />
            {{ showForm ? 'Cerrar formulario' : 'Agregar estudiante' }}
          </ion-button>
        </section>

        <form v-if="showForm" class="student-form" @submit.prevent="addStudent">
          <div class="form-heading">
            <span class="form-icon">
              <ion-icon :icon="personAddOutline" aria-hidden="true" />
            </span>
            <div>
              <h2>Nuevo estudiante</h2>
              <p>Completa los datos para crear su carnet.</p>
            </div>
          </div>

          <div class="form-fields">
            <ion-input
              v-model="newStudent.name"
              fill="outline"
              label="Nombre completo"
              label-placement="stacked"
              name="student-name"
              autocomplete="name"
              placeholder="Ej. Ana Martínez"
              required
            />
            <ion-input
              v-model="newStudent.course"
              fill="outline"
              label="Curso"
              label-placement="stacked"
              name="student-course"
              placeholder="Ej. 2.º A"
              required
            />
            <ion-input
              v-model="newStudent.email"
              fill="outline"
              label="Correo electrónico (opcional)"
              label-placement="stacked"
              name="student-email"
              type="email"
              autocomplete="email"
              placeholder="ana@ejemplo.com"
            />
          </div>

          <p v-if="formError" class="form-error" role="alert">{{ formError }}</p>
          <ion-button class="submit-button" type="submit">
            <ion-icon :icon="checkmarkOutline" slot="start" aria-hidden="true" />
            Crear carnet
          </ion-button>
        </form>

        <section class="directory">
          <div class="directory-heading">
            <div>
              <h2>Estudiantes</h2>
              <p>{{ studentCountLabel }}</p>
            </div>
          </div>

          <ion-searchbar
            v-model="searchTerm"
            class="student-search"
            placeholder="Buscar por nombre, curso o carnet"
            :debounce="150"
            aria-label="Buscar estudiantes"
          />

          <div v-if="students.length === 0" class="empty-state">
            <span class="empty-icon">
              <ion-icon :icon="peopleOutline" aria-hidden="true" />
            </span>
            <h3>Aún no hay estudiantes</h3>
            <p>Agrega el primer estudiante para generar su carnet.</p>
            <ion-button class="empty-action" @click="toggleForm">
              Agregar estudiante
            </ion-button>
          </div>

          <div v-else-if="filteredStudents.length === 0" class="empty-state">
            <span class="empty-icon">
              <ion-icon :icon="searchOutline" aria-hidden="true" />
            </span>
            <h3>No encontramos coincidencias</h3>
            <p>Prueba con otro nombre, curso o número de carnet.</p>
          </div>

          <div v-else class="student-grid">
            <article v-for="student in filteredStudents" :key="student.id" class="student-card">
              <div class="card-banner">
                <span>CARNET ESTUDIANTIL</span>
                <ion-icon :icon="schoolOutline" aria-hidden="true" />
              </div>
              <div class="card-content">
                <div class="student-identity">
                  <span class="student-avatar">{{ getInitials(student.name) }}</span>
                  <div class="identity-copy">
                    <h3>{{ student.name }}</h3>
                    <span class="student-id">{{ student.id }}</span>
                  </div>
                </div>
                <div class="student-details">
                  <div class="detail-row">
                    <ion-icon :icon="bookOutline" aria-hidden="true" />
                    <span>{{ student.course }}</span>
                  </div>
                  <div v-if="student.email" class="detail-row">
                    <ion-icon :icon="mailOutline" aria-hidden="true" />
                    <span>{{ student.email }}</span>
                  </div>
                </div>
                <div class="card-footer">
                  <span>ESTUDIANTE ACTIVO</span>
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
  IonInput,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/vue';
import {
  bookOutline,
  checkmarkCircle,
  checkmarkOutline,
  closeOutline,
  homeOutline,
  mailOutline,
  peopleOutline,
  personAddOutline,
  schoolOutline,
  searchOutline,
} from 'ionicons/icons';

interface Student {
  id: string;
  name: string;
  course: string;
  email: string;
}

const students = ref<Student[]>([]);
const searchTerm = ref('');
const showForm = ref(false);
const formError = ref('');
const nextStudentNumber = ref(1);
const newStudent = reactive({
  name: '',
  course: '',
  email: '',
});

const filteredStudents = computed(() => {
  const query = searchTerm.value.trim().toLocaleLowerCase();
  if (!query) return students.value;

  return students.value.filter((student) =>
    [student.name, student.course, student.id, student.email].some((value) =>
      value.toLocaleLowerCase().includes(query),
    ),
  );
});

const studentCountLabel = computed(() => {
  const count = students.value.length;
  return `${count} ${count === 1 ? 'estudiante registrado' : 'estudiantes registrados'}`;
});

function toggleForm() {
  showForm.value = !showForm.value;
  formError.value = '';
}

function addStudent() {
  const name = newStudent.name.trim();
  const course = newStudent.course.trim();

  if (!name || !course) {
    formError.value = 'Escribe el nombre completo y el curso para crear el carnet.';
    return;
  }

  students.value.unshift({
    id: `EST-${String(nextStudentNumber.value).padStart(4, '0')}`,
    name,
    course,
    email: newStudent.email.trim(),
  });
  nextStudentNumber.value += 1;
  newStudent.name = '';
  newStudent.course = '';
  newStudent.email = '';
  searchTerm.value = '';
  formError.value = '';
  showForm.value = false;
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toLocaleUpperCase())
    .join('');
}
</script>

<style scoped>
.student-content {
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

.add-student-panel {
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

.student-form {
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

.form-fields ion-input {
  --highlight-color-focused: #0891b2;
  --highlight-color-valid: #0891b2;
}

.form-fields ion-input:last-child {
  grid-column: 1 / -1;
}

.form-error {
  margin: 12px 0 0;
  color: #c2414b;
  font-size: 14px;
}

.submit-button {
  margin: 18px 0 0 auto;
  display: flex;
  width: fit-content;
  min-height: 46px;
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

.student-search {
  --background: #ffffff;
  --border-radius: 14px;
  --box-shadow: 0 3px 12px rgba(23, 48, 68, 0.05);
  --color: #173044;
  --icon-color: #0891b2;
  --placeholder-color: #8494a4;
  margin: 0 0 18px;
  padding: 0;
}

.student-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.student-card {
  overflow: hidden;
  border: 1px solid #e1eaf0;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 7px 20px rgba(23, 48, 68, 0.07);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.student-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 28px rgba(23, 48, 68, 0.12);
}

.card-banner {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 78px;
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
  padding: 0 20px 16px;
}

.student-identity {
  position: relative;
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: -29px;
}

.student-avatar {
  display: grid;
  width: 66px;
  height: 66px;
  flex: 0 0 auto;
  place-items: center;
  border: 4px solid #ffffff;
  border-radius: 50%;
  background: linear-gradient(145deg, #e6f7fa, #ccebf0);
  color: #087c99;
  font-size: 17px;
  font-weight: 700;
  box-shadow: 0 0 0 1px #bde4eb;
}

.identity-copy {
  min-width: 0;
  padding-top: 26px;
}

.identity-copy h3 {
  overflow: hidden;
  margin-bottom: 4px;
  color: #173044;
  font-size: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.student-id {
  display: inline-block;
  padding: 4px 9px;
  border-radius: 999px;
  background: #edf8fa;
  color: #087c99;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.student-details {
  display: grid;
  gap: 10px;
  margin: 18px 0;
  padding: 14px 0;
  border-top: 1px solid #edf2f6;
  border-bottom: 1px solid #edf2f6;
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  color: #465b6b;
  font-size: 14px;
}

.detail-row ion-icon {
  flex: 0 0 auto;
  color: #0891b2;
  font-size: 18px;
}

.detail-row span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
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

  .page-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .add-student-panel {
    align-items: stretch;
    flex-direction: column;
    margin: 22px 0 30px;
    padding: 16px;
  }

  .add-button {
    width: 100%;
  }

  .student-form {
    padding: 18px 14px;
  }

  .form-fields,
  .student-grid {
    grid-template-columns: 1fr;
  }

  .form-fields ion-input:last-child {
    grid-column: auto;
  }

  .submit-button {
    width: 100%;
    margin-top: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .student-card {
    transition: none;
  }
}
</style>
