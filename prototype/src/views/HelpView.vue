<script setup lang="ts">
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from 'reka-ui'
import { ref } from 'vue'
import AppScreen from '../components/AppScreen.vue'
import Icon from '../components/Icon.vue'
import { avisar } from '../store'

const faqs = [
  {
    id: 'odometro',
    pregunta: '¿Qué hago si mi odómetro o chicote está roto?',
    respuesta:
      'En Ajustes activa "Mi odómetro no funciona". Itinera llevará el seguimiento con tu rutina semanal y por tiempo calendario, sin pedirte cifras del tablero.',
  },
  {
    id: 'resumen',
    pregunta: '¿Exportar mi historial tiene costo?',
    respuesta:
      'No. El resumen en PDF desde Bitácora es gratis siempre y te permite ocultar o mostrar montos antes de compartirlo.',
  },
  {
    id: 'intervalos',
    pregunta: '¿Puedo cambiar cada cuánto toca el cambio de aceite?',
    respuesta:
      'Sí. Entra al detalle de cualquier pieza o a Ajustes → Intervalos de mantenimiento para ajustar el recorrido o los días según tu manual o tu taller.',
  },
  {
    id: 'pro',
    pregunta: '¿Cómo cancelo Itinera Pro si ya no lo necesito?',
    respuesta:
      'Desde la configuración de suscripciones de Google Play o App Store. Tu moto principal y tu bitácora local siguen disponibles sin costo.',
  },
]

const correo = ref('')
const mensaje = ref('')

function enviarDuda() {
  if (!mensaje.value.trim()) {
    avisar('Escribe tu duda antes de enviar')
    return
  }
  correo.value = ''
  mensaje.value = ''
  avisar('Duda enviada. Te responderemos por correo en 24 a 48 h hábiles.')
}
</script>

<template>
  <AppScreen title="Ayuda y soporte" back="/settings">
    <div class="flex flex-col gap-3 px-4 pb-6 pt-3">
      <!-- Capa 1: Preguntas frecuentes dentro de la app -->
      <section aria-labelledby="ayuda-faq">
        <h2 id="ayuda-faq" class="section-title">1. Preguntas frecuentes</h2>
        <p class="label-text mt-0.5">Respuestas rápidas sin salir de la app.</p>
        <AccordionRoot type="single" collapsible class="card mt-2 divide-y divide-line/60">
          <AccordionItem v-for="f in faqs" :key="f.id" :value="f.id">
            <AccordionHeader>
              <AccordionTrigger class="row-tap group justify-between px-4 py-2.5 text-base font-bold text-ink">
                <span class="pr-2">{{ f.pregunta }}</span>
                <Icon name="chevron" :size="20" class="text-ink-muted transition-transform group-data-[state=open]:rotate-90" />
              </AccordionTrigger>
            </AccordionHeader>
            <AccordionContent class="px-4 pb-3.5 text-sm text-ink-muted">
              {{ f.respuesta }}
            </AccordionContent>
          </AccordionItem>
        </AccordionRoot>
      </section>

      <!-- Capa 2: Formulario por correo (cuentas gratuitas) -->
      <section class="card px-4 py-3.5" aria-labelledby="ayuda-correo">
        <div class="flex items-center gap-2">
          <Icon name="mail" :size="20" class="text-brand" />
          <h2 id="ayuda-correo" class="section-title">2. Escríbenos por correo</h2>
        </div>
        <p class="label-text mt-1">
          Para cuentas gratuitas respondemos por correo en 24 a 48 horas hábiles.
        </p>
        <form class="mt-3 flex flex-col gap-2.5" @submit.prevent="enviarDuda">
          <label class="flex flex-col gap-1 text-sm font-medium text-ink">
            Tu correo (para responderte)
            <input
              v-model="correo"
              type="email"
              class="field bg-elevated!"
              placeholder="nombre@ejemplo.com"
              autocomplete="email"
            />
          </label>
          <label class="flex flex-col gap-1 text-sm font-medium text-ink">
            ¿En qué te podemos ayudar?
            <textarea
              v-model="mensaje"
              rows="3"
              class="field bg-elevated! py-2.5"
              placeholder="Cuéntanos brevemente tu duda"
            />
          </label>
          <button type="submit" class="btn-primary mt-1 w-full">Enviar duda</button>
        </form>
      </section>

      <!-- Capa 3: Aviso de canal privado WhatsApp Business -->
      <section class="card px-4 py-3.5" aria-labelledby="ayuda-privado">
        <div class="flex items-center gap-2">
          <Icon name="shield" :size="20" class="text-ink-muted" />
          <h2 id="ayuda-privado" class="text-base font-bold text-ink">3. Canal privado de atención</h2>
        </div>
        <p class="mt-1 text-sm text-ink-muted">
          El canal privado de WhatsApp Business está reservado exclusivamente para comercios aliados y cuentas de Itinera Pro activas, accesible dentro de su panel correspondiente.
        </p>
        <RouterLink to="/settings/pro" class="btn-elevated mt-2.5 w-full text-base">
          Conocer Itinera Pro
        </RouterLink>
      </section>
    </div>
  </AppScreen>
</template>
