import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { DataService } from '../../services/data';

declare var gsap: any;

interface ServiceInfo {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
  icon: string;
}

interface VeterinarianInfo {
  id: number;
  name: string;
  specialty: string;
  colegiatura: string;
  email: string;
  avatar: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="landing-container min-h-screen text-on-background bg-background font-sans">
      
      <!-- Premium Navbar -->
      <nav class="fixed top-0 left-0 w-full z-50 bg-background/85 backdrop-blur-md border-b border-outline-variant/50 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <span class="material-symbols-outlined text-[24px]">pets</span>
            </div>
            <div>
              <span class="font-bold text-xl tracking-tight text-white flex items-center gap-1.5">
                SisVet <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">VETCARE</span>
              </span>
            </div>
          </div>
          
          <div class="hidden md:flex items-center gap-8 font-medium text-sm text-on-surface-variant">
            <a href="#inicio" class="hover:text-white transition-colors duration-200">Inicio</a>
            <a href="#servicios" class="hover:text-white transition-colors duration-200">Servicios</a>
            <a href="#nosotros" class="hover:text-white transition-colors duration-200">Nosotros</a>
            <a href="#veterinarios" class="hover:text-white transition-colors duration-200">Especialistas</a>
            <a href="#reserva" class="hover:text-white transition-colors duration-200">Agendar Cita</a>
          </div>
          
          <div class="flex items-center gap-3">
            <a 
              [routerLink]="isAuthenticated() ? '/dashboard' : '/login'" 
              class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-outline-variant bg-surface-container/50 hover:bg-surface-container-high hover:border-primary/50 text-white font-semibold text-sm transition-all duration-300 shadow-sm cursor-pointer">
              <span class="material-symbols-outlined text-[18px]">account_circle</span>
              {{ isAuthenticated() ? 'Ir al Panel' : 'Acceso Personal' }}
            </a>
            
            <!-- Login icon link -->
            <a 
              routerLink="/login" 
              class="w-10 h-10 rounded-xl border border-outline-variant bg-surface-container/50 hover:bg-primary/20 hover:border-primary hover:text-primary text-on-surface-variant flex items-center justify-center transition-all duration-300 cursor-pointer"
              title="Acceso Personal / Login">
              <span class="material-symbols-outlined text-[20px]">login</span>
            </a>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <header id="inicio" class="relative pt-36 pb-24 overflow-hidden bg-[radial-gradient(circle_at_50%_0%,_rgba(143,94,229,0.12),_transparent_45%)]">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <!-- Hero Left Content -->
          <div class="lg:col-span-7 flex flex-col gap-6 hero-text z-10">
            <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 w-fit backdrop-blur-md">
              <span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              Cuidado Veterinario de Vanguardia
            </span>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              El cuidado que tu mascota <span class="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">merece</span>, la tranquilidad que buscas.
            </h1>
            <p class="text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              En SisVet combinamos tecnología médica de punta, un equipo de especialistas con vocación y un sistema de gestión inteligente para garantizar la salud óptima de tus engreídos.
            </p>
            <div class="flex flex-wrap items-center gap-4 mt-2">
              <a 
                href="#reserva" 
                class="px-6 py-3.5 rounded-xl bg-primary-container text-white hover:bg-primary-container/90 active:scale-[0.98] font-bold text-base transition-all shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer">
                <span class="material-symbols-outlined">calendar_month</span>
                Agendar Cita Médica
              </a>
              <a 
                href="#servicios" 
                class="px-6 py-3.5 rounded-xl bg-surface border border-outline-variant hover:border-on-surface-variant/40 text-on-surface font-semibold text-base transition-all flex items-center gap-2 cursor-pointer">
                Nuestros Servicios
              </a>
            </div>
          </div>
          
          <!-- Hero Right Graphic/Interactive Card -->
          <div class="lg:col-span-5 relative flex justify-center hero-image">
            <div class="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary to-secondary opacity-15 blur-xl"></div>
            
            <div class="relative w-full max-w-[400px] rounded-3xl border border-outline-variant bg-surface/75 p-6 shadow-2xl backdrop-blur-md flex flex-col gap-6">
              <div class="flex items-center justify-between pb-4 border-b border-outline-variant/60">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                    🐾
                  </div>
                  <div>
                    <h4 class="font-bold text-sm text-white">Estado de Emergencias</h4>
                    <p class="text-[11px] text-secondary font-medium">Clínica Abierta 24/7</p>
                  </div>
                </div>
                <span class="flex h-2.5 w-2.5 relative">
                  <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </span>
              </div>
              
              <!-- Quick Stats inside Hero card -->
              <div class="flex flex-col gap-3">
                <div class="p-3.5 bg-surface-container rounded-xl flex items-center justify-between border border-outline-variant/40">
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-primary text-[20px]">groups</span>
                    <span class="text-xs font-semibold text-on-surface-variant">Pacientes Atendidos</span>
                  </div>
                  <span class="text-sm font-bold text-white">+15,000</span>
                </div>
                
                <div class="p-3.5 bg-surface-container rounded-xl flex items-center justify-between border border-outline-variant/40">
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-secondary text-[20px]">medical_services</span>
                    <span class="text-xs font-semibold text-on-surface-variant">Veterinarios Especialistas</span>
                  </div>
                  <span class="text-sm font-bold text-white">5+ Staff</span>
                </div>

                <div class="p-3.5 bg-surface-container rounded-xl flex items-center justify-between border border-outline-variant/40">
                  <div class="flex items-center gap-3">
                    <span class="material-symbols-outlined text-tertiary text-[20px]">thumb_up</span>
                    <span class="text-xs font-semibold text-on-surface-variant">Satisfacción de Clientes</span>
                  </div>
                  <span class="text-sm font-bold text-white">99.2%</span>
                </div>
              </div>
              
              <div class="bg-primary/10 border border-primary/20 rounded-2xl p-4 text-center">
                <p class="text-xs text-on-surface-variant mb-2">¿Primera visita? Recibe un</p>
                <h3 class="text-xl font-bold text-primary">15% de Descuento</h3>
                <p class="text-[10px] text-on-surface-variant mt-1">En el primer chequeo médico de tu mascota</p>
              </div>
            </div>
          </div>
          
        </div>
      </header>

      <!-- Services Section -->
      <section id="servicios" class="py-24 border-t border-outline-variant/50 bg-surface-container-low/40">
        <div class="max-w-7xl mx-auto px-6">
          <div class="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span class="text-xs font-bold uppercase tracking-wider text-primary">Especialidades Médicas</span>
            <h2 class="text-3xl md:text-4xl font-bold text-white tracking-tight">Nuestros Servicios Profesionales</h2>
            <p class="text-sm md:text-base text-on-surface-variant">
              Ofrecemos una gama completa de servicios veterinarios médicos y estéticos, con profesionales altamente calificados para cada área de salud.
            </p>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div 
              *ngFor="let s of services" 
              class="group relative bg-surface border border-outline-variant hover:border-primary/45 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300 mb-6">
                  <span class="material-symbols-outlined text-[26px]">{{ s.icon }}</span>
                </div>
                <h3 class="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{{ s.name }}</h3>
                <p class="text-xs md:text-sm text-on-surface-variant leading-relaxed mb-4">{{ s.description }}</p>
              </div>
              <div class="flex items-center justify-between pt-4 border-t border-outline-variant/45 mt-4">
                <span class="text-xs font-semibold text-on-surface-variant">Duración: <strong class="text-white">{{ s.duration }} min</strong></span>
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-secondary-container text-on-secondary-container text-xs font-bold">
                  S/ {{ s.price.toFixed(2) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- About Us Section -->
      <section id="nosotros" class="py-24 border-t border-outline-variant/50">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-5 flex justify-center relative">
            <div class="absolute w-72 h-72 rounded-full bg-primary/10 blur-3xl -top-10 -left-10"></div>
            <div class="absolute w-72 h-72 rounded-full bg-secondary/10 blur-3xl -bottom-10 -right-10"></div>
            
            <div class="relative w-full max-w-[400px] border border-outline-variant bg-surface rounded-3xl overflow-hidden p-3 shadow-lg">
              <div class="rounded-2xl overflow-hidden h-[380px] bg-gradient-to-br from-primary-container to-surface flex items-center justify-center relative">
                <span class="material-symbols-outlined text-[120px] text-white/10 select-none">home_health</span>
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <h4 class="text-xl font-bold text-white">Nuestra Clínica Principal</h4>
                  <p class="text-xs text-on-surface-variant mt-1 flex items-center gap-1">
                    <span class="material-symbols-outlined text-[14px]">location_on</span>
                    Av. Principal 123, San Isidro
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div class="lg:col-span-7 flex flex-col gap-6">
            <span class="text-xs font-bold uppercase tracking-wider text-secondary">¿Quiénes Somos?</span>
            <h2 class="text-3xl md:text-4xl font-bold text-white tracking-tight">Cuidamos a tu mascota con amor, ciencia y tecnología</h2>
            <p class="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Fundada con el firme compromiso de ofrecer un servicio médico veterinario de la más alta calidad, nuestra clínica se ha consolidado como un referente regional. Contamos con quirófano completamente equipado, laboratorio clínico y diagnóstico por imágenes digital.
            </p>
            <p class="text-sm md:text-base text-on-surface-variant leading-relaxed">
              Creemos firmemente que cada mascota es un miembro especial de la familia. Por eso, diseñamos programas personalizados de salud preventiva y vacunación para cada etapa de su vida.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary text-[24px]">verified</span>
                <span class="text-sm font-semibold text-white">Equipos de Última Generación</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary text-[24px]">verified</span>
                <span class="text-sm font-semibold text-white">Historial Clínico Digitalizado</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary text-[24px]">verified</span>
                <span class="text-sm font-semibold text-white">Vacunación con Lote Certificado</span>
              </div>
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-secondary text-[24px]">verified</span>
                <span class="text-sm font-semibold text-white">Atención de Emergencias 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Specialists/Veterinarians Section -->
      <section id="veterinarios" class="py-24 border-t border-outline-variant/50 bg-surface-container-low/40">
        <div class="max-w-7xl mx-auto px-6">
          <div class="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span class="text-xs font-bold uppercase tracking-wider text-primary">Staff Médico</span>
            <h2 class="text-3xl md:text-4xl font-bold text-white tracking-tight">Nuestros Veterinarios Especialistas</h2>
            <p class="text-sm md:text-base text-on-surface-variant">
              Conoce a los doctores encargados de brindar la mejor atención de precisión clínica a tus engreídos.
            </p>
          </div>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div 
              *ngFor="let v of vets" 
              class="group bg-surface border border-outline-variant hover:border-secondary/45 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
              <div class="w-24 h-24 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center font-bold text-3xl border border-secondary/20 shadow-inner select-none shrink-0 group-hover:scale-105 transition-transform duration-300">
                {{ v.avatar }}
              </div>
              <div class="flex flex-col gap-2">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-secondary/15 text-secondary border border-secondary/25 w-fit mx-auto md:mx-0">
                  {{ v.specialty }}
                </span>
                <h3 class="text-lg font-bold text-white">Dr(a). {{ v.name }}</h3>
                <p class="text-xs text-on-surface-variant font-medium">Colegiatura: <strong class="text-white">{{ v.colegiatura }}</strong></p>
                <p class="text-[12px] text-on-surface-variant flex items-center justify-center md:justify-start gap-1">
                  <span class="material-symbols-outlined text-[14px]">mail</span>
                  {{ v.email }}
                </p>
                <div class="flex items-center justify-center md:justify-start gap-2 mt-2">
                  <span class="w-2 h-2 rounded-full bg-secondary"></span>
                  <span class="text-[11px] font-semibold text-secondary">Disponible para consultas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials Section -->
      <section class="py-24 border-t border-outline-variant/50">
        <div class="max-w-7xl mx-auto px-6">
          <div class="text-center max-w-2xl mx-auto mb-16 flex flex-col gap-3">
            <span class="text-xs font-bold uppercase tracking-wider text-secondary">Testimonios</span>
            <h2 class="text-3xl md:text-4xl font-bold text-white tracking-tight">Lo que dicen las familias SisVet</h2>
            <p class="text-sm md:text-base text-on-surface-variant">
              Nos enorgullece recibir reseñas positivas de nuestros clientes, quienes valoran nuestra precisión y calidez.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col justify-between">
              <div class="flex flex-col gap-3">
                <div class="flex items-center text-tertiary">
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                </div>
                <p class="text-xs md:text-sm text-on-surface-variant italic leading-relaxed">
                  "El Dr. Carlos Mendoza operó de emergencia a mi perro Max. La cirugía menor salió de maravilla y nos mantuvo informados en cada paso. Muy profesionales y humanos."
                </p>
              </div>
              <div class="flex items-center gap-3 pt-4 border-t border-outline-variant/45 mt-4">
                <div class="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                  AH
                </div>
                <div>
                  <h4 class="text-xs font-bold text-white">Alejandro Herrera</h4>
                  <p class="text-[10px] text-on-surface-variant">Dueño de Max (Boxer)</p>
                </div>
              </div>
            </div>

            <div class="bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col justify-between">
              <div class="flex flex-col gap-3">
                <div class="flex items-center text-tertiary">
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                </div>
                <p class="text-xs md:text-sm text-on-surface-variant italic leading-relaxed">
                  "El servicio de vacunación y control preventivo es espectacular. Lo digitalizan todo y me envían correos recordatorios para la siguiente dosis de mi gata Luna."
                </p>
              </div>
              <div class="flex items-center gap-3 pt-4 border-t border-outline-variant/45 mt-4">
                <div class="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-xs">
                  BP
                </div>
                <div>
                  <h4 class="text-xs font-bold text-white">Beatriz Ponce</h4>
                  <p class="text-[10px] text-on-surface-variant">Dueña de Luna (Siamés)</p>
                </div>
              </div>
            </div>

            <div class="bg-surface border border-outline-variant rounded-2xl p-6 flex flex-col justify-between">
              <div class="flex flex-col gap-3">
                <div class="flex items-center text-tertiary">
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                  <span class="material-symbols-outlined text-fill">star</span>
                </div>
                <p class="text-xs md:text-sm text-on-surface-variant italic leading-relaxed">
                  "Llevamos a Toby por problemas dermatológicos y la Dra. María Gomez le dio un diagnóstico exacto. El tratamiento funcionó al 100% en pocos días. Recomiendo la clínica."
                </p>
              </div>
              <div class="flex items-center gap-3 pt-4 border-t border-outline-variant/45 mt-4">
                <div class="w-8 h-8 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center font-bold text-xs">
                  GO
                </div>
                <div>
                  <h4 class="text-xs font-bold text-white">Gustavo Ortiz</h4>
                  <p class="text-[10px] text-on-surface-variant">Dueño de Toby (Poodle)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Booking Section (Scheduler Form) -->
      <section id="reserva" class="py-24 border-t border-outline-variant/50 bg-gradient-to-b from-transparent to-surface-container-lowest/60 relative">
        <div class="max-w-3xl mx-auto px-6">
          <div class="text-center mb-12 flex flex-col gap-3">
            <span class="text-xs font-bold uppercase tracking-wider text-primary">Reserva en Línea</span>
            <h2 class="text-3xl font-bold text-white tracking-tight">Agendar una Cita Médica</h2>
            <p class="text-sm text-on-surface-variant">
              Completa el formulario en 3 sencillos pasos. Tu cita quedará pre-registrada de inmediato y te enviaremos una notificación de confirmación.
            </p>
          </div>
          
          <!-- Modern Step Progress Indicator -->
          <div class="flex items-center justify-between max-w-md mx-auto mb-10 relative">
            <div class="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-outline-variant z-0">
              <div 
                class="h-full bg-primary transition-all duration-300"
                [style.width.%]="formStep() === 1 ? 0 : formStep() === 2 ? 50 : 100">
              </div>
            </div>
            
            <button 
              (click)="goToStep(1)"
              class="relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 cursor-pointer"
              [ngClass]="formStep() >= 1 ? 'bg-primary border-primary text-white' : 'bg-surface border-outline-variant text-on-surface-variant'">
              1
            </button>
            <button 
              (click)="goToStep(2)"
              [disabled]="formStep() < 2 && !validateStep1()"
              class="relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 cursor-pointer disabled:cursor-not-allowed"
              [ngClass]="formStep() >= 2 ? 'bg-primary border-primary text-white' : 'bg-surface border-outline-variant text-on-surface-variant'">
              2
            </button>
            <button 
              (click)="goToStep(3)"
              [disabled]="formStep() < 3 && (!validateStep1() || !validateStep2())"
              class="relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-300 cursor-pointer disabled:cursor-not-allowed"
              [ngClass]="formStep() >= 3 ? 'bg-primary border-primary text-white' : 'bg-surface border-outline-variant text-on-surface-variant'">
              3
            </button>
          </div>

          <!-- Glassmorphic Form Card -->
          <div class="card bg-surface/80 border border-outline-variant p-8 rounded-3xl shadow-xl relative min-h-[380px]">
            
            <!-- Step 1: Client Info -->
            <div *ngIf="formStep() === 1" class="flex flex-col gap-4 animate-fade-in">
              <h3 class="font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span class="material-symbols-outlined text-primary">person</span>
                Paso 1: Datos del Dueño (Cliente)
              </h3>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="dni">Número de Documento (DNI/CE)</label>
                  <input 
                    type="text" 
                    id="dni" 
                    [(ngModel)]="bookingForm.dni" 
                    required 
                    class="form-control" 
                    placeholder="Ingrese su DNI (8 dígitos)">
                </div>
                <div class="form-group flex items-end">
                  <button 
                    type="button" 
                    (click)="simulateDniSearch()"
                    [disabled]="bookingForm.dni.length < 8"
                    class="btn btn-secondary w-full disabled:opacity-50 disabled:cursor-not-allowed">
                    <span class="material-symbols-outlined text-[18px]">search</span>
                    Consultar DNI (Reniec)
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="nombres">Nombres</label>
                  <input type="text" id="nombres" [(ngModel)]="bookingForm.nombres" required class="form-control" placeholder="Tus nombres">
                </div>
                <div class="form-group">
                  <label for="apellidos">Apellidos</label>
                  <input type="text" id="apellidos" [(ngModel)]="bookingForm.apellidos" required class="form-control" placeholder="Tus apellidos">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="telefono">Teléfono / Celular</label>
                  <input type="text" id="telefono" [(ngModel)]="bookingForm.telefono" required class="form-control" placeholder="Ej. 999888777">
                </div>
                <div class="form-group">
                  <label for="correo">Correo Electrónico</label>
                  <input type="email" id="correo" [(ngModel)]="bookingForm.correo" required class="form-control" placeholder="tu.correo@ejemplo.com">
                </div>
              </div>

              <div class="flex justify-end mt-4">
                <button 
                  type="button" 
                  [disabled]="!validateStep1()" 
                  (click)="nextStep()" 
                  class="btn btn-primary min-w-[140px] disabled:opacity-50 disabled:cursor-not-allowed">
                  Siguiente
                  <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <!-- Step 2: Pet Info -->
            <div *ngIf="formStep() === 2" class="flex flex-col gap-4 animate-fade-in">
              <h3 class="font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span class="material-symbols-outlined text-primary">pets</span>
                Paso 2: Datos de tu Mascota
              </h3>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="nombreMascota">Nombre de la Mascota</label>
                  <input type="text" id="nombreMascota" [(ngModel)]="bookingForm.nombreMascota" required class="form-control" placeholder="Nombre del engreído">
                </div>
                <div class="form-group">
                  <label for="especie">Especie</label>
                  <select id="especie" [(ngModel)]="bookingForm.especie" (change)="onEspecieChange()" class="form-control">
                    <option value="Perro">Perro</option>
                    <option value="Gato">Gato</option>
                    <option value="Ave">Ave</option>
                    <option value="Conejo">Conejo</option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="raza">Raza</label>
                  <select id="raza" [(ngModel)]="bookingForm.raza" class="form-control">
                    <option value="" disabled selected>Selecciona raza</option>
                    <option *ngFor="let r of filteredRazas" [value]="r">{{ r }}</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Sexo</label>
                  <div class="flex gap-4 mt-2">
                    <label class="flex items-center gap-2 text-sm font-medium cursor-pointer">
                      <input type="radio" name="sexo" value="M" [(ngModel)]="bookingForm.sexo" class="accent-primary"> Macho
                    </label>
                    <label class="flex items-center gap-2 text-sm font-medium cursor-pointer">
                      <input type="radio" name="sexo" value="F" [(ngModel)]="bookingForm.sexo" class="accent-primary"> Hembra
                    </label>
                  </div>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="peso">Peso Aproximado (kg)</label>
                  <input type="number" id="peso" [(ngModel)]="bookingForm.peso" class="form-control" placeholder="Ej. 12.5">
                </div>
                <div class="form-group">
                  <label for="edad">Edad (años aproximados)</label>
                  <input type="number" id="edad" [(ngModel)]="bookingForm.edad" class="form-control" placeholder="Ej. 3">
                </div>
              </div>

              <div class="flex justify-between mt-4">
                <button type="button" (click)="prevStep()" class="btn btn-secondary">
                  <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                  Atrás
                </button>
                <button 
                  type="button" 
                  [disabled]="!validateStep2()" 
                  (click)="nextStep()" 
                  class="btn btn-primary min-w-[140px] disabled:opacity-50 disabled:cursor-not-allowed">
                  Siguiente
                  <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>

            <!-- Step 3: Schedule Details -->
            <div *ngIf="formStep() === 3" class="flex flex-col gap-4 animate-fade-in">
              <h3 class="font-bold text-lg text-white mb-2 flex items-center gap-2">
                <span class="material-symbols-outlined text-primary">calendar_today</span>
                Paso 3: Detalles de la Cita
              </h3>
              
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="servicio">Servicio Requerido</label>
                  <select id="servicio" [(ngModel)]="bookingForm.idServicio" class="form-control">
                    <option value="" disabled selected>Selecciona un servicio</option>
                    <option *ngFor="let s of services" [value]="s.id">
                      {{ s.name }} (S/ {{ s.price.toFixed(2) }})
                    </option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="veterinario">Especialista Preferido</label>
                  <select id="veterinario" [(ngModel)]="bookingForm.idVeterinario" class="form-control">
                    <option value="" disabled selected>Cualquier veterinario disponible</option>
                    <option *ngFor="let v of vets" [value]="v.id">
                      {{ v.name }} - {{ v.specialty }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="form-group">
                  <label for="fecha">Fecha</label>
                  <input type="date" id="fecha" [(ngModel)]="bookingForm.fecha" [min]="todayDate" class="form-control">
                </div>
                <div class="form-group">
                  <label for="hora">Hora</label>
                  <select id="hora" [(ngModel)]="bookingForm.hora" class="form-control">
                    <option value="" disabled selected>Selecciona un turno</option>
                    <option *ngFor="let h of availableHours" [value]="h">{{ h }}</option>
                  </select>
                </div>
              </div>

              <div class="form-group">
                <label for="motivo">Motivo de la Cita</label>
                <textarea id="motivo" [(ngModel)]="bookingForm.motivo" rows="2" class="form-control" placeholder="Describe brevemente el síntoma o consulta de tu mascota"></textarea>
              </div>

              <div class="flex justify-between mt-4">
                <button type="button" (click)="prevStep()" class="btn btn-secondary">
                  <span class="material-symbols-outlined text-[18px]">arrow_back</span>
                  Atrás
                </button>
                <button 
                  type="button" 
                  [disabled]="!validateStep3() || isSubmitting()" 
                  (click)="submitBooking()" 
                  class="btn btn-primary min-w-[160px] disabled:opacity-50 disabled:cursor-not-allowed">
                  <span *ngIf="isSubmitting()">Procesando...</span>
                  <span *ngIf="!isSubmitting()" class="flex items-center gap-1">
                    Confirmar Reserva
                    <span class="material-symbols-outlined text-[18px]">done_all</span>
                  </span>
                </button>
              </div>
            </div>

          </div>
        </div>

        <!-- Success overlay modal -->
        <div 
          *ngIf="showSuccessModal()" 
          class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md animate-fade-in">
          
          <div class="relative w-full max-w-[500px] bg-surface border border-outline-variant/80 rounded-3xl p-8 shadow-2xl flex flex-col gap-6 items-center text-center animate-scale-up">
            
            <div class="w-16 h-16 rounded-full bg-secondary/15 text-secondary flex items-center justify-center shadow-lg border border-secondary/20 animate-pulse">
              <span class="material-symbols-outlined text-[36px] font-bold">check_circle</span>
            </div>
            
            <div>
              <h3 class="text-2xl font-bold text-white tracking-tight">¡Cita Pre-Registrada con Éxito!</h3>
              <p class="text-xs text-on-surface-variant mt-2 max-w-sm">
                Tu solicitud ha sido procesada por el sistema. Guarda tu boleto digital de confirmación.
              </p>
            </div>
            
            <!-- Ticket Barcode styling -->
            <div class="w-full bg-surface-container border border-outline-variant/65 rounded-2xl p-5 flex flex-col gap-4 relative overflow-hidden text-left font-sans">
              <!-- Decorative dotted divider on sides -->
              <div class="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-8 rounded-r-full bg-surface -ml-2 border-r border-outline-variant"></div>
              <div class="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-8 rounded-l-full bg-surface -mr-2 border-l border-outline-variant"></div>
              
              <div class="flex justify-between items-start">
                <div>
                  <p class="text-[10px] uppercase font-bold text-primary tracking-wider">Boleto de Reserva</p>
                  <h4 class="text-sm font-bold text-white mt-0.5">VetCare Citas Online</h4>
                </div>
                <div class="text-right">
                  <p class="text-[10px] text-on-surface-variant font-medium">CÓDIGO DE RESERVA</p>
                  <p class="text-sm font-mono font-bold text-secondary">{{ generatedBookingId }}</p>
                </div>
              </div>
              
              <div class="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-b border-outline-variant/40 py-3 text-xs">
                <div>
                  <p class="text-[10px] text-on-surface-variant font-medium uppercase">Mascota</p>
                  <p class="font-bold text-white mt-0.5">{{ bookingForm.nombreMascota }} ({{ bookingForm.especie }})</p>
                </div>
                <div>
                  <p class="text-[10px] text-on-surface-variant font-medium uppercase">Servicio</p>
                  <p class="font-bold text-white mt-0.5">{{ getSelectedServiceName() }}</p>
                </div>
                <div class="mt-2">
                  <p class="text-[10px] text-on-surface-variant font-medium uppercase">Fecha y Hora</p>
                  <p class="font-bold text-white mt-0.5">{{ bookingForm.fecha }} a las {{ bookingForm.hora }}</p>
                </div>
                <div class="mt-2">
                  <p class="text-[10px] text-on-surface-variant font-medium uppercase">Médico Asignado</p>
                  <p class="font-bold text-white mt-0.5">{{ getSelectedVetName() }}</p>
                </div>
              </div>
              
              <div class="flex flex-col items-center gap-1.5 pt-1">
                <!-- Barcode visualizer simulation -->
                <div class="w-full h-8 bg-white/5 rounded-md flex items-center justify-around px-4">
                  <div class="w-1.5 h-full bg-white/70"></div>
                  <div class="w-[1px] h-full bg-white/70"></div>
                  <div class="w-2 h-full bg-white/70"></div>
                  <div class="w-1 h-full bg-white/70"></div>
                  <div class="w-1.5 h-full bg-white/70"></div>
                  <div class="w-[2px] h-full bg-white/70"></div>
                  <div class="w-1 h-full bg-white/70"></div>
                  <div class="w-2 h-full bg-white/70"></div>
                  <div class="w-1 h-full bg-white/70"></div>
                  <div class="w-1.5 h-full bg-white/70"></div>
                  <div class="w-[1px] h-full bg-white/70"></div>
                  <div class="w-2.5 h-full bg-white/70"></div>
                </div>
                <p class="text-[9px] font-mono text-on-surface-variant tracking-widest">{{ generatedBookingId }}</p>
              </div>
            </div>
            
            <div class="flex flex-col gap-2 w-full mt-2">
              <button 
                (click)="closeSuccessModal()" 
                class="btn btn-primary w-full py-3 text-sm font-semibold">
                Entendido
              </button>
              <p class="text-[10px] text-on-surface-variant leading-relaxed">
                Nos comunicaremos con el número <strong>{{ bookingForm.telefono }}</strong> o al correo <strong>{{ bookingForm.correo }}</strong> para reconfirmar la fecha y hora final de la atención.
              </p>
            </div>
            
          </div>
        </div>

      </section>

      <!-- Sleek Modern Footer -->
      <footer class="bg-surface-container-lowest border-t border-outline-variant/60 py-16 text-xs text-on-surface-variant font-medium leading-relaxed">
        <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-white font-bold">
                🐾
              </div>
              <span class="font-bold text-base tracking-tight text-white">SisVet</span>
            </div>
            <p class="text-[11px] leading-relaxed max-w-xs">
              Plataforma empresarial de cuidado clínico veterinario avanzado y agendamiento interactivo en tiempo real.
            </p>
            <p class="text-[10px] text-primary mt-2">
              © 2026 SisVet Inc. Todos los derechos reservados.
            </p>
          </div>

          <div class="flex flex-col gap-3">
            <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-1">Servicios Principales</h4>
            <a href="#servicios" class="hover:text-white transition-colors">Consulta General</a>
            <a href="#servicios" class="hover:text-white transition-colors">Vacunación y Control</a>
            <a href="#servicios" class="hover:text-white transition-colors">Desparasitación Semanal</a>
            <a href="#servicios" class="hover:text-white transition-colors">Cirugía Menor y Trauma</a>
            <a href="#servicios" class="hover:text-white transition-colors">Diagnóstico por Imágenes</a>
          </div>

          <div class="flex flex-col gap-3">
            <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-1">Horario de Atención</h4>
            <p class="text-on-surface">Lunes a Viernes:</p>
            <p class="font-bold text-white -mt-1.5">08:00 AM - 08:00 PM</p>
            <p class="text-on-surface mt-1">Sábados y Domingos:</p>
            <p class="font-bold text-white -mt-1.5">09:00 AM - 05:00 PM</p>
            <span class="text-secondary font-semibold mt-1">Soporte de Emergencia 24 Horas</span>
          </div>

          <div class="flex flex-col gap-3">
            <h4 class="text-sm font-bold text-white uppercase tracking-wider mb-1">Contáctanos</h4>
            <p class="flex items-center gap-1.5">
              <span class="material-symbols-outlined text-[14px]">call</span>
              +51 999 888 777
            </p>
            <p class="flex items-center gap-1.5 mt-1">
              <span class="material-symbols-outlined text-[14px]">mail</span>
              contacto&#64;sisvet.com
            </p>
            <p class="flex items-center gap-1.5 mt-1">
              <span class="material-symbols-outlined text-[14px]">location_on</span>
              Av. Principal 123, San Isidro, Lima
            </p>
          </div>
          
        </div>
        <div class="max-w-7xl mx-auto px-6 pt-8 border-t border-outline-variant/40 text-center flex flex-col md:flex-row justify-between items-center gap-4 text-[10px]">
          <div class="flex gap-4">
            <a href="#" class="hover:text-white">Políticas de Privacidad</a>
            <a href="#" class="hover:text-white">Términos de Servicio</a>
            <a href="#" class="hover:text-white">Libro de Reclamaciones</a>
          </div>
          <p>Desarrollado con precisión clínica por Google DeepMind Temurin Team.</p>
        </div>
      </footer>

    </div>
  `,
  styles: [`
    .landing-container {
      scroll-behavior: smooth;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes scaleUp {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fade-in {
      animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-scale-up {
      animation: scaleUp 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
  `]
})
export class LandingComponent implements OnInit {
  formStep = signal(1);
  isSubmitting = signal(false);
  showSuccessModal = signal(false);
  generatedBookingId = '';
  todayDate = '';

  // Fake database details for fallback
  services: ServiceInfo[] = [
    { id: 1, name: 'Consulta General', description: 'Chequeo completo de constantes vitales, revisión bucal, de oídos, piel y diagnóstico general.', price: 50.00, duration: 30, icon: 'medical_services' },
    { id: 2, name: 'Vacunación', description: 'Administración de vacunas esenciales (Séxtuple, Triple Felina, Antirrábica) con registro por lotes.', price: 35.00, duration: 20, icon: 'vaccines' },
    { id: 3, name: 'Desparasitación', description: 'Tratamiento oral o inyectable contra parásitos internos y externos, ajustado por peso.', price: 40.00, duration: 20, icon: 'bug_report' },
    { id: 4, name: 'Radiografía Digital', description: 'Diagnóstico inmediato por imágenes radiológicas de alta definición ósea y de órganos.', price: 120.00, duration: 45, icon: 'settings_accessibility' },
    { id: 5, name: 'Ecografía Clínica', description: 'Ecografía abdominal o torácica en tiempo real guiada por especialista para chequeos precisos.', price: 150.00, duration: 45, icon: 'home_health' },
    { id: 6, name: 'Cirugía Menor', description: 'Sutura de heridas, castración, esterilización y biopsias realizadas en quirófano estéril.', price: 250.00, duration: 90, icon: 'surgical_spade' },
  ];

  vets: VeterinarianInfo[] = [
    { id: 1, name: 'Carlos Mendoza', specialty: 'Medicina General', colegiatura: 'CM9999', email: 'carlos.mendoza@sisvet.com', avatar: '👨‍⚕️' },
    { id: 2, name: 'María Gómez', specialty: 'Cirugía General', colegiatura: 'CM8888', email: 'maria.gomez@sisvet.com', avatar: '👩‍⚕️' },
  ];

  filteredRazas: string[] = [];

  // Hours available for mock booking
  availableHours = [
    '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', '03:00 PM',
    '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'
  ];

  // Map of species to common breeds
  breedsMap: { [key: string]: string[] } = {
    'Perro': ['Labrador Retriever', 'Poodle (Caniche)', 'Golden Retriever', 'Chihuahua', 'Schnauzer', 'Bulldog Francés', 'Boxer', 'Cruce / Mestizo', 'Pastor Alemán', 'Cocker Spaniel'],
    'Gato': ['Persa', 'Siamés', 'Angora', 'Maine Coon', 'Bengalí', 'Común Europeo / Mestizo', 'Esfinge', 'Ragdoll'],
    'Ave': ['Canario', 'Loro Amazonas', 'Periquito Australiano', 'Cacatúa', 'Cotorra'],
    'Conejo': ['Cabeza de León', 'Enano Holandés', 'Angora', 'Belier (Orejitas Caídas)', 'Mestizo']
  };

  bookingForm = {
    // Client details
    nombres: '',
    apellidos: '',
    dni: '',
    telefono: '',
    correo: '',
    // Pet details
    nombreMascota: '',
    especie: 'Perro',
    raza: '',
    sexo: 'M',
    peso: '',
    edad: '',
    // Appointment details
    idServicio: '',
    idVeterinario: '',
    fecha: '',
    hora: '',
    motivo: ''
  };

  constructor(
    private authService: AuthService, 
    private router: Router,
    private dataService: DataService
  ) {
    const today = new Date();
    // format as YYYY-MM-DD
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    this.todayDate = `${yyyy}-${mm}-${dd}`;
  }

  ngOnInit(): void {
    // If logged in, we could redirect, or let them stay.
    // Let's redirect if they are logged in and they want to see dashboard directly
    this.onEspecieChange();
    this.animateLanding();
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  onEspecieChange(): void {
    const spec = this.bookingForm.especie;
    this.filteredRazas = this.breedsMap[spec] || [];
    this.bookingForm.raza = '';
  }

  goToStep(step: number): void {
    if (step === 1) {
      this.formStep.set(1);
    } else if (step === 2 && this.validateStep1()) {
      this.formStep.set(2);
    } else if (step === 3 && this.validateStep1() && this.validateStep2()) {
      this.formStep.set(3);
    }
  }

  nextStep(): void {
    const current = this.formStep();
    if (current === 1 && this.validateStep1()) {
      this.formStep.set(2);
    } else if (current === 2 && this.validateStep2()) {
      this.formStep.set(3);
    }
  }

  prevStep(): void {
    const current = this.formStep();
    if (current > 1) {
      this.formStep.set(current - 1);
    }
  }

  validateStep1(): boolean {
    return (
      this.bookingForm.dni.length >= 8 &&
      this.bookingForm.nombres.trim().length > 0 &&
      this.bookingForm.apellidos.trim().length > 0 &&
      this.bookingForm.telefono.trim().length >= 9 &&
      this.bookingForm.correo.trim().includes('@')
    );
  }

  validateStep2(): boolean {
    return (
      this.bookingForm.nombreMascota.trim().length > 0 &&
      this.bookingForm.especie.trim().length > 0 &&
      this.bookingForm.raza.trim().length > 0
    );
  }

  validateStep3(): boolean {
    return (
      this.bookingForm.idServicio !== '' &&
      this.bookingForm.fecha !== '' &&
      this.bookingForm.hora !== ''
    );
  }

  simulateDniSearch(): void {
    let dni = this.bookingForm.dni;
    if (dni) {
      dni = dni.trim();
      this.bookingForm.dni = dni;
    }
    if (!dni || dni.length < 8) return;

    this.dataService.consultarDni(dni).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.bookingForm.nombres = res.data.nombres || '';
          const p = res.data.apellidoPaterno || '';
          const m = res.data.apellidoMaterno || '';
          this.bookingForm.apellidos = `${p} ${m}`.trim();
        } else {
          alert('No se pudo encontrar información para ese DNI.');
        }
      },
      error: (err) => {
        alert('No se pudo encontrar información para ese DNI.');
      }
    });
  }

  getSelectedServiceName(): string {
    const id = Number(this.bookingForm.idServicio);
    const service = this.services.find(s => s.id === id);
    return service ? service.name : 'Consulta Médica';
  }

  getSelectedVetName(): string {
    if (!this.bookingForm.idVeterinario) return 'Cualquier disponible';
    const id = Number(this.bookingForm.idVeterinario);
    const vet = this.vets.find(v => v.id === id);
    return vet ? `Dr(a). ${vet.name}` : 'Cualquier disponible';
  }

  submitBooking(): void {
    if (!this.validateStep1() || !this.validateStep2() || !this.validateStep3()) return;

    this.isSubmitting.set(true);

    // Simulate network delay
    setTimeout(() => {
      this.isSubmitting.set(false);
      
      // Generate randomized confirmation ID
      const randomHex = Math.floor(0x100000 + Math.random() * 0x900000).toString(16).toUpperCase();
      const prefix = this.bookingForm.especie === 'Perro' ? 'CAN' : this.bookingForm.especie === 'Gato' ? 'FEL' : 'VET';
      this.generatedBookingId = `${prefix}-${randomHex}`;

      this.showSuccessModal.set(true);
    }, 1500);
  }

  closeSuccessModal(): void {
    this.showSuccessModal.set(false);
    // Reset form
    this.bookingForm = {
      nombres: '',
      apellidos: '',
      dni: '',
      telefono: '',
      correo: '',
      nombreMascota: '',
      especie: 'Perro',
      raza: '',
      sexo: 'M',
      peso: '',
      edad: '',
      idServicio: '',
      idVeterinario: '',
      fecha: '',
      hora: '',
      motivo: ''
    };
    this.formStep.set(1);
  }

  animateLanding(): void {
    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        const tl = gsap.timeline();
        
        // Animación de aparición de textos hero
        tl.fromTo('.hero-text > *', 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
        );

        // Animación de la tarjeta gráfica hero
        tl.fromTo('.hero-image', 
          { opacity: 0, scale: 0.93, x: 20 },
          { opacity: 1, scale: 1, x: 0, duration: 0.9, ease: 'power3.out' },
          '-=0.6'
        );
      }
    }, 100);
  }
}
