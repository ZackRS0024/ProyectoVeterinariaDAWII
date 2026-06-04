import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Cita, Mascota, Veterinario, Servicio } from '../../services/data';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="flex gap-gutter h-[calc(100vh-140px)] overflow-hidden box-border">
      
      <!-- Left Column: Interactive Calendar View -->
      <div class="flex-1 bg-surface rounded-xl border border-outline-variant shadow-sm flex flex-col h-full overflow-hidden">
        
        <!-- Calendar Toolbar -->
        <div class="px-lg py-md border-b border-outline-variant flex justify-between items-center bg-surface-container">
          <div class="flex items-center gap-md">
            <h2 class="font-headline-sm text-headline-sm text-on-surface">{{ getCalendarTitle() }}</h2>
            <div class="flex items-center bg-surface-container-high rounded-lg border border-outline-variant p-1">
              <button (click)="previousWeek()" class="w-8 h-8 rounded flex items-center justify-center hover:bg-surface-container text-on-surface-variant transition-colors">
                <span class="material-symbols-outlined">chevron_left</span>
              </button>
              <button (click)="goToday()" class="px-3 py-1 font-label-md text-label-md text-on-surface hover:bg-surface-container rounded transition-colors">Hoy</button>
              <button (click)="nextWeek()" class="w-8 h-8 rounded flex items-center justify-center hover:bg-surface-container text-on-surface-variant transition-colors">
                <span class="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
          
          <div class="flex items-center gap-md">
            <!-- Status Legend -->
            <div class="hidden xl:flex items-center gap-sm mr-4">
              <div class="flex items-center gap-xs">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.4)]"></span>
                <span class="font-label-sm text-label-sm text-on-surface-variant">Pendiente</span>
              </div>
              <div class="flex items-center gap-xs">
                <span class="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_6px_rgba(99,102,241,0.4)]"></span>
                <span class="font-label-sm text-label-sm text-on-surface-variant">Confirmada</span>
              </div>
              <div class="flex items-center gap-xs">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.4)]"></span>
                <span class="font-label-sm text-label-sm text-on-surface-variant">Atendida</span>
              </div>
              <div class="flex items-center gap-xs">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.4)]"></span>
                <span class="font-label-sm text-label-sm text-on-surface-variant">Cancelada</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Calendar Filters Sub-Toolbar -->
        <div class="px-lg py-xs border-b border-outline-variant flex flex-wrap gap-md items-center bg-surface-container-low/30 justify-between">
          <div class="flex flex-wrap items-center gap-md py-1 flex-1">
            <!-- Search input -->
            <div class="relative w-full max-w-xs">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant">search</span>
              <input 
                type="text" 
                [(ngModel)]="searchTerm"
                placeholder="Buscar por mascota, dueño, vet, servicio..." 
                class="w-full bg-surface-container border border-outline-variant rounded-lg py-1.5 pl-9 pr-4 focus:outline-none focus:border-primary text-[12px] text-on-surface placeholder:text-on-surface-variant/60">
            </div>

            <!-- Vet Filter -->
            <div class="flex items-center gap-xs">
              <span class="text-[11px] text-on-surface-variant font-medium">Vet:</span>
              <select 
                [(ngModel)]="filterVetId"
                class="bg-surface-container-low border border-outline-variant rounded-lg py-1 px-3 text-[11px] focus:outline-none focus:border-primary text-on-surface">
                <option [value]="0">Todos los Veterinarios</option>
                <option *ngFor="let v of veterinarios()" [value]="v.idVeterinario">Dr. {{ v.nombreCompleto }}</option>
              </select>
            </div>

            <!-- Status Filter -->
            <div class="flex items-center gap-xs">
              <span class="text-[11px] text-on-surface-variant font-medium">Estado:</span>
              <select 
                [(ngModel)]="filterEstado"
                class="bg-surface-container-low border border-outline-variant rounded-lg py-1 px-3 text-[11px] focus:outline-none focus:border-primary text-on-surface">
                <option value="TODOS">Todos los Estados</option>
                <option value="PROGRAMADA">PROGRAMADA</option>
                <option value="REPROGRAMADA">REPROGRAMADA</option>
                <option value="ATENDIDA">ATENDIDA</option>
                <option value="CANCELADA">CANCELADA</option>
              </select>
            </div>
          </div>

          <!-- Quick statistics badge -->
          <div class="flex items-center gap-sm shrink-0">
            <span class="text-[11px] text-on-surface-variant font-medium">
              Viendo: <strong class="text-on-surface font-semibold">{{ getFilteredCitas().length }}</strong> de {{ citas().length }} citas
            </span>
            <button 
              *ngIf="searchTerm || filterVetId !== 0 || filterEstado !== 'TODOS'"
              (click)="clearFilters()" 
              class="text-[11px] text-primary hover:text-surface-tint font-bold underline transition-colors">
              Limpiar filtros
            </button>
          </div>
        </div>

        <!-- Calendar Header (Days) -->
        <div class="grid grid-cols-[65px_repeat(7,_1fr)] border-b border-outline-variant bg-surface sticky top-0 z-10">
          <div class="border-r border-outline-variant p-2 flex items-end justify-center">
            <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Hora</span>
          </div>
          <!-- Day Headers -->
          <div 
            *ngFor="let day of weekDays; let i = index" 
            class="p-3 text-center border-r border-outline-variant"
            [ngClass]="{'bg-primary-container/10': isToday(day)}">
            <div class="font-label-sm text-label-sm uppercase" [ngClass]="isToday(day) ? 'text-primary font-bold' : 'text-on-surface-variant'">
              {{ getDayName(day) }}
            </div>
            <div class="font-headline-sm text-headline-sm mt-1" [ngClass]="isToday(day) ? 'text-primary font-bold' : 'text-on-surface'">
              {{ day.getDate() }}
            </div>
          </div>
        </div>

        <!-- Calendar Body (Scrollable Grid) -->
        <div class="flex-grow overflow-y-auto relative bg-surface">
          <div class="grid grid-cols-[65px_repeat(7,_1fr)] min-h-[600px] relative">
            
            <!-- Time Column -->
            <div class="border-r border-outline-variant calendar-grid-bg flex flex-col pt-[30px] z-10 bg-surface sticky left-0">
              <!-- Hour markers (every 60px height) -->
              <div *ngFor="let h of hourMarkers" class="h-[60px] text-right pr-2">
                <span class="font-label-sm text-label-sm text-on-surface-variant relative -top-3">{{ h }}:00</span>
              </div>
            </div>

            <!-- Day Columns -->
            <div 
              *ngFor="let day of weekDays"
              class="border-r border-outline-variant calendar-grid-bg relative"
              [ngClass]="{'bg-primary-container/5': isToday(day), 'bg-surface-container-low/20': isWeekend(day)}">
              
              <!-- Cita blocks in column -->
              <div 
                *ngFor="let cita of getCitasForDay(day)"
                [style.top.px]="getEventTop(cita.fechaHora)"
                [style.height.px]="58"
                (click)="openStateModal(cita)"
                class="absolute left-1 right-1 rounded-xl border-l-4 shadow-lg p-2 flex flex-col justify-between overflow-hidden hover:shadow-2xl hover:scale-[1.02] hover:-translate-y-[1px] transition-all duration-300 cursor-pointer group animate-slideIn"
                [ngClass]="getEventClass(cita.estadoCita)"
                [title]="cita.nombreMascota + ' - ' + cita.nombreServicio + ' (Dr. ' + cita.nombreVeterinario + ')\nMotivo: ' + cita.motivo">
                
                <div class="flex justify-between items-center leading-none gap-1">
                  <span class="font-label-sm text-[11px] font-bold truncate">{{ cita.nombreMascota }}</span>
                  <span class="font-label-xs text-[9px] opacity-75 shrink-0">{{ getHourOnly(cita.fechaHora) }}</span>
                </div>
                
                <div class="flex justify-between items-end leading-none">
                  <div class="flex items-center gap-1 min-w-0">
                    <span class="material-symbols-outlined text-[12px] opacity-80 shrink-0">{{ getServiceIcon(cita.nombreServicio) }}</span>
                    <span class="text-[9px] opacity-90 truncate">{{ cita.nombreServicio }}</span>
                  </div>
                  <span class="text-[9px] font-bold opacity-80 shrink-0">{{ getServicioPrecio(cita.idServicio) }}</span>
                </div>
              </div>

              <!-- Time Line indicator inside today's column -->
              <div 
                *ngIf="isToday(day) && showTimeIndicator"
                [style.top.px]="timeIndicatorTop"
                class="absolute left-0 right-0 h-[2px] bg-error z-20">
                <div class="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-error animate-ping"></div>
                <div class="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-error"></div>
              </div>

            </div>

          </div>
        </div>

      </div>

      <!-- Right Column: Daily Agenda Sidebar -->
      <aside class="w-[360px] bg-surface rounded-xl border border-outline-variant shadow-sm flex flex-col h-full overflow-hidden shrink-0">
        <!-- Agenda Header -->
        <div class="p-lg border-b border-outline-variant bg-surface-container flex flex-col gap-sm">
          <div class="flex justify-between items-center">
            <h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Agenda Diaria</h3>
          </div>
          <div class="flex items-center justify-between">
            <p class="font-body-sm text-body-sm text-on-surface-variant font-medium capitalize">{{ formatDateHeader(selectedDate) }}</p>
            <span class="px-2.5 py-1 bg-surface-container-high border border-outline-variant rounded-md font-label-sm text-label-sm text-on-surface">
              {{ getCitasForDay(selectedDate).length }} Citas
            </span>
          </div>
        </div>

        <!-- Mini Date Picker -->
        <div class="px-md py-sm border-b border-outline-variant bg-surface-container/30 flex justify-between items-center gap-1.5 overflow-x-auto no-scrollbar">
          <div 
            *ngFor="let day of weekDays"
            (click)="selectDate(day)"
            class="flex flex-col items-center py-2 px-1.5 rounded-xl cursor-pointer min-w-[42px] transition-all duration-300 border"
            [ngClass]="isSelectedDate(day) ? 'bg-primary border-primary text-on-primary shadow-lg scale-105 font-bold' : 'bg-surface-container border-outline-variant/30 text-on-surface-variant hover:bg-surface-container-high hover:border-outline-variant/80'">
            <span class="font-label-xs text-[8px] uppercase tracking-wider opacity-85">{{ getDayNameShort(day) }}</span>
            <span class="font-label-md text-label-md mt-0.5">{{ day.getDate() }}</span>
          </div>
        </div>

        <!-- Agenda List (Scrollable) -->
        <div class="flex-grow overflow-y-auto p-md flex flex-col gap-sm bg-surface">
          <div 
            *ngFor="let cita of getCitasForDay(selectedDate)" 
            class="p-md rounded-xl border flex flex-col gap-sm relative transition-all duration-300 hover:shadow-md select-none"
            [ngClass]="getAgendaCardClass(cita)">
            
            <!-- Row 1: Header/Time & State & Actions -->
            <div class="flex items-center justify-between gap-sm">
              <div class="flex items-center gap-sm">
                <div class="flex items-center justify-center w-12 h-8 rounded-lg bg-surface-container border border-outline-variant font-label-md text-label-md font-bold text-on-surface">
                  {{ getHourOnly(cita.fechaHora) }}
                </div>
                <span 
                  class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label-sm text-[9px] uppercase tracking-wider border"
                  [ngClass]="getBadgeClass(cita.estadoCita)">
                  <span class="w-1.5 h-1.5 rounded-full animate-pulse" [ngClass]="getBadgeDotClass(cita.estadoCita)"></span>
                  {{ cita.estadoCita }}
                </span>
              </div>
              
              <div class="flex items-center gap-1">
                <button 
                  (click)="toggleAgendaExpand(cita.idCita!)"
                  class="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container"
                  title="Ver detalles">
                  <span class="material-symbols-outlined text-[18px]">
                    {{ expandedAgendaCitaId() === cita.idCita ? 'expand_less' : 'expand_more' }}
                  </span>
                </button>
                <button (click)="openStateModal(cita)" class="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container" title="Actualizar estado">
                  <span class="material-symbols-outlined text-[18px]">edit</span>
                </button>
              </div>
            </div>
            
            <!-- Row 2: Pet & Service Details -->
            <div class="flex gap-md items-start">
              <div class="p-2 rounded-xl bg-surface-container-high border border-outline-variant text-primary shrink-0">
                <span class="material-symbols-outlined text-[24px]">{{ getServiceIcon(cita.nombreServicio) }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex justify-between items-start gap-1">
                  <h4 class="font-label-md text-[14px] font-semibold text-on-surface font-bold" [ngClass]="{'line-through opacity-60': cita.estadoCita === 'CANCELADA'}">
                    {{ cita.nombreMascota }}
                  </h4>
                  <span class="font-label-md text-[12px] font-bold text-primary shrink-0">{{ getServicioPrecio(cita.idServicio) }}</span>
                </div>
                <p class="text-[12px] text-on-surface-variant mt-0.5 truncate">{{ cita.nombreServicio }} • <span class="opacity-80">Dr. {{ cita.nombreVeterinario }}</span></p>
                
                <!-- Owner and breed -->
                <p class="text-[11px] text-on-surface-variant/70 mt-0.5 truncate">
                  Dueño: <span class="text-on-surface-variant/90 font-medium">{{ getOwnerName(cita.idMascota) }}</span> • {{ getPetBreed(cita.idMascota) }}
                </p>
              </div>
            </div>

            <!-- Row 3: Expanded Detail Panel -->
            <div 
              *ngIf="expandedAgendaCitaId() === cita.idCita"
              class="border-t border-outline-variant/40 pt-sm mt-xs flex flex-col gap-xs text-[12px] animate-slideIn">
              <div>
                <span class="font-semibold text-on-surface-variant">Motivo:</span>
                <p class="text-on-surface/90 bg-surface-container-low/40 p-2 rounded-md mt-1 italic border border-outline-variant/20">{{ cita.motivo }}</p>
              </div>
              <div *ngIf="cita.observaciones">
                <span class="font-semibold text-on-surface-variant">Observaciones:</span>
                <p class="text-on-surface/80 bg-surface-container-low/20 p-2 rounded-md mt-1 border border-outline-variant/10 text-xs">{{ cita.observaciones }}</p>
              </div>
              <div class="grid grid-cols-2 gap-sm mt-1 bg-surface-container-high/30 p-2 rounded-md border border-outline-variant/30">
                <div>
                  <span class="text-[10px] text-on-surface-variant uppercase block">Especialidad Vet.</span>
                  <span class="font-medium text-on-surface">{{ getVeterinarioEspecialidad(cita.idVeterinario) }}</span>
                </div>
                <div class="text-right">
                  <span class="text-[10px] text-on-surface-variant uppercase block">ID Cita</span>
                  <span class="font-medium text-on-surface-variant font-mono">#{{ cita.idCita }}</span>
                </div>
              </div>
            </div>

            <!-- Row 4: Quick Actions -->
            <div class="flex gap-2 mt-1 border-t border-outline-variant/30 pt-sm" *ngIf="cita.estadoCita === 'PROGRAMADA' || cita.estadoCita === 'REPROGRAMADA'">
              <button (click)="cancelCitaDirect(cita)" class="flex-grow py-1.5 px-3 rounded-lg border border-outline-variant font-label-md text-label-md text-error hover:bg-error/10 hover:border-error/30 transition-all duration-300">
                Cancelar
              </button>
              <button 
                *ngIf="!authService.isRecepcionista()"
                (click)="attendCitaDirect(cita)" 
                class="flex-grow py-1.5 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md hover:bg-surface-tint hover:scale-[1.02] shadow-sm transition-all duration-300">
                Atendido
              </button>
            </div>

          </div>

          <div *ngIf="getCitasForDay(selectedDate).length === 0" class="text-center py-xl text-on-surface-variant flex flex-col items-center justify-center gap-sm">
            <span class="material-symbols-outlined text-[48px] opacity-40">calendar_today</span>
            <span>No hay citas programadas para este día.</span>
          </div>
        </div>

        <!-- Quick Action Footer in Agenda -->
        <div class="p-md border-t border-outline-variant bg-surface-container">
          <button (click)="openAddModal()" class="w-full py-2.5 px-4 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-surface-tint shadow-sm transition-all duration-300 ease-in-out flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[18px]">add</span>
            Programar Nueva Cita
          </button>
        </div>
      </aside>

      <!-- Modal Add Cita -->
      <div *ngIf="isModalOpen()" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-md">
        <div class="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-2xl max-w-lg w-full p-lg animate-slideIn">
          <div class="flex items-center justify-between border-b border-outline-variant pb-md mb-md">
            <div class="flex items-center gap-sm">
              <span class="material-symbols-outlined text-primary text-[28px]">calendar_month</span>
              <h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">Programar Cita Médica</h3>
            </div>
            <button (click)="closeModal()" class="text-on-surface-variant hover:text-on-surface text-[24px]">&times;</button>
          </div>
          
          <form (ngSubmit)="saveCita()" #citaForm="ngForm" class="flex flex-col gap-md">
            
            <!-- Search Autocomplete for Mascota -->
            <div class="form-group flex flex-col gap-xs relative">
              <label for="mascotaSearch" class="font-label-md text-label-md text-on-surface-variant">Paciente (Mascota)</label>
              <div class="relative">
                <input 
                  type="text"
                  id="mascotaSearch"
                  class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 pl-4 pr-10 focus:outline-none focus:border-primary text-body-sm text-on-surface"
                  placeholder="Escribe el nombre de la mascota o dueño para buscar..."
                  [(ngModel)]="petSearchQuery"
                  (focus)="isPetDropdownOpen.set(true)"
                  (blur)="onPetSearchBlur()"
                  name="mascotaSearchQuery"
                  autocomplete="off"
                  required>
                <button 
                  type="button" 
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface text-xs"
                  (click)="clearMascotaSelection()">
                  {{ activeCita.idMascota ? '✕' : '▼' }}
                </button>
              </div>
              
              <!-- Suggestions Dropdown -->
              <div 
                *ngIf="isPetDropdownOpen() && filteredMascotas().length > 0"
                class="absolute left-0 right-0 top-full mt-1 max-h-52 overflow-y-auto bg-surface-container border border-outline-variant rounded-lg shadow-2xl z-[9999] py-1">
                <button
                  type="button"
                  *ngFor="let m of filteredMascotas()"
                  (mousedown)="selectMascota(m)"
                  class="w-full text-left px-4 py-2 text-body-sm hover:bg-surface-container-high transition-colors text-on-surface flex flex-col gap-0.5 border-b border-outline-variant/30 last:border-b-0 cursor-pointer">
                  <span class="font-semibold text-white">{{ m.nombre }}</span>
                  <span class="text-[11px] text-on-surface-variant">Dueño: {{ m.nombreCliente || 'Sin dueño' }} • {{ m.nombreEspecie || '' }} - {{ m.nombreRaza || '' }}</span>
                </button>
              </div>
              <div 
                *ngIf="isPetDropdownOpen() && petSearchQuery.trim() !== '' && filteredMascotas().length === 0"
                class="absolute left-0 right-0 top-full mt-1 bg-surface-container border border-outline-variant rounded-lg shadow-2xl z-[9999] p-3 text-center text-xs text-on-surface-variant">
                No se encontraron mascotas.
              </div>
            </div>

            <div class="grid grid-cols-2 gap-md">
              <div class="form-group flex flex-col gap-xs">
                <label for="veterinario" class="font-label-md text-label-md text-on-surface-variant">Veterinario</label>
                <select 
                  id="veterinario" 
                  name="idVeterinario" 
                  [(ngModel)]="activeCita.idVeterinario" 
                  required 
                  class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface">
                  <option [value]="0" disabled>Seleccione...</option>
                  <option *ngFor="let v of veterinarios()" [value]="v.idVeterinario">
                    Dr. {{ v.nombreCompleto }} ({{ v.especialidad }})
                  </option>
                </select>
              </div>

              <div class="form-group flex flex-col gap-xs">
                <label for="servicio" class="font-label-md text-label-md text-on-surface-variant">Servicio</label>
                <select 
                  id="servicio" 
                  name="idServicio" 
                  [(ngModel)]="activeCita.idServicio" 
                  required 
                  class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface">
                  <option [value]="0" disabled>Seleccione...</option>
                  <option *ngFor="let s of servicios()" [value]="s.idServicio">
                    {{ s.nombre }} (S/ {{ s.precio.toFixed(2) }})
                  </option>
                </select>
              </div>
            </div>

            <div class="form-group flex flex-col gap-xs">
              <label for="fechaHora" class="font-label-md text-label-md text-on-surface-variant">Fecha y Hora</label>
              <input 
                type="datetime-local" 
                id="fechaHora" 
                name="fechaHora" 
                [(ngModel)]="activeCita.fechaHora" 
                required 
                class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface">
            </div>

            <div class="form-group flex flex-col gap-xs">
              <label for="motivo" class="font-label-md text-label-md text-on-surface-variant">Motivo</label>
              <input 
                type="text" 
                id="motivo" 
                name="motivo" 
                [(ngModel)]="activeCita.motivo" 
                required 
                class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface" 
                placeholder="Motivo de la consulta">
            </div>

            <div class="form-group flex flex-col gap-xs">
              <label for="obs" class="font-label-md text-label-md text-on-surface-variant">Observaciones</label>
              <textarea 
                id="obs" 
                name="observaciones" 
                [(ngModel)]="activeCita.observaciones" 
                rows="2"
                class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface" 
                placeholder="Notas iniciales..."></textarea>
            </div>

            <div class="flex justify-end gap-sm border-t border-outline-variant/50 pt-md mt-sm">
              <button 
                type="button" 
                (click)="closeModal()" 
                class="bg-surface-container-lowest border border-outline-variant text-primary font-label-md text-label-md py-sm px-md rounded-lg hover:bg-surface-container transition-colors">
                Cancelar
              </button>
              <button 
                type="submit" 
                [disabled]="!citaForm.valid" 
                class="bg-primary text-on-primary font-label-md text-label-md py-sm px-md rounded-lg hover:bg-surface-tint transition-colors">
                Programar
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Change State -->
      <div *ngIf="isStateModalOpen()" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-md">
        <div class="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-xl max-w-sm w-full p-lg animate-slideIn">
          <div class="flex items-center justify-between border-b border-outline-variant pb-md mb-md">
            <div class="flex items-center gap-sm">
              <span class="material-symbols-outlined text-primary text-[24px]">published_with_changes</span>
              <h3 class="font-headline-sm text-headline-sm text-on-surface font-bold font-bold">Actualizar Estado</h3>
            </div>
            <button (click)="closeStateModal()" class="text-on-surface-variant hover:text-on-surface text-[24px]">&times;</button>
          </div>
          
          <form (ngSubmit)="saveStateChange()" class="flex flex-col gap-md">
            <div class="form-group flex flex-col gap-xs">
              <label for="newState" class="font-label-md text-label-md text-on-surface-variant">Nuevo Estado</label>
              <select 
                id="newState" 
                name="newState" 
                [(ngModel)]="selectedStateId" 
                required 
                class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface">
                <option [value]="0" disabled>Seleccione...</option>
                <option *ngIf="!authService.isRecepcionista()" [value]="2">ATENDIDA</option>
                <option [value]="4">REPROGRAMADA</option>
                <option [value]="3">CANCELADA</option>
              </select>
            </div>

            <div class="form-group flex flex-col gap-xs">
              <label for="stateObs" class="font-label-md text-label-md text-on-surface-variant">Observación</label>
              <textarea 
                id="stateObs" 
                name="stateObs" 
                [(ngModel)]="stateObservation" 
                required
                rows="3"
                class="w-full bg-surface-container border border-outline-variant rounded-lg py-2 px-4 focus:outline-none focus:border-primary text-body-sm text-on-surface" 
                placeholder="Escriba la nota médica o motivo del cambio..."></textarea>
            </div>

            <div class="flex justify-end gap-sm border-t border-outline-variant/50 pt-md mt-sm">
              <button 
                type="button" 
                (click)="closeStateModal()" 
                class="bg-surface-container-lowest border border-outline-variant text-primary font-label-md text-label-md py-sm px-md rounded-lg hover:bg-surface-container transition-colors">
                Cancelar
              </button>
              <button 
                type="submit" 
                [disabled]="selectedStateId === 0 || stateObservation.trim() === ''" 
                class="bg-primary text-on-primary font-label-md text-label-md py-sm px-md rounded-lg hover:bg-surface-tint transition-colors">
                Confirmar
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Premium Glassmorphic Confirmation Modal -->
      <div *ngIf="isConfirmOpen()" class="fixed inset-0 bg-black/60 backdrop-blur-md z-[101] flex items-center justify-center p-md animate-fadeIn">
        <div class="bg-surface border border-outline-variant rounded-xl overflow-hidden shadow-2xl max-w-sm w-full p-lg animate-slideIn">
          <div class="flex items-center gap-md border-b border-outline-variant pb-md mb-md">
            <span class="material-symbols-outlined text-error text-[32px]">warning</span>
            <h3 class="font-headline-sm text-headline-sm text-on-surface font-bold">{{ confirmTitle }}</h3>
          </div>
          <p class="font-body-md text-on-surface-variant text-[14px] leading-relaxed mb-lg">{{ confirmMessage }}</p>
          <div class="flex justify-end gap-sm border-t border-outline-variant/50 pt-md">
            <button 
              type="button" 
              (click)="closeConfirm()" 
              class="bg-surface-container-lowest border border-outline-variant text-primary font-label-md text-label-md py-sm px-md rounded-lg hover:bg-surface-container transition-colors">
              Cancelar
            </button>
            <button 
              type="button"
              (click)="executeConfirm()" 
              class="bg-error text-on-error font-label-md text-label-md py-sm px-md rounded-lg hover:bg-error-container transition-colors">
              Confirmar
            </button>
          </div>
        </div>
      </div>

      <!-- Premium Glassmorphic Toast Notification -->
      <div 
        *ngIf="toastMessage()" 
        class="fixed top-6 right-6 z-[99999] flex items-center gap-md px-lg py-md rounded-2xl border backdrop-blur-xl shadow-2xl transition-all duration-300 transform scale-100 translate-y-0 toast-notification"
        [ngClass]="{
          'bg-emerald-500/10 border-emerald-500/30 text-emerald-400': toastType() === 'success',
          'bg-rose-500/10 border-rose-500/30 text-rose-400': toastType() === 'error',
          'bg-amber-500/10 border-amber-500/30 text-amber-400': toastType() === 'warning'
        }">
        <span class="material-symbols-outlined text-2xl">
          {{ toastType() === 'success' ? 'check_circle' : toastType() === 'error' ? 'error' : 'warning' }}
        </span>
        <div class="flex flex-col">
          <span class="font-headline-sm text-sm font-semibold text-white">
            {{ toastType() === 'success' ? 'Éxito' : toastType() === 'error' ? 'Error' : 'Advertencia' }}
          </span>
          <p class="font-body-sm text-sm text-white/90 leading-tight mt-0.5">{{ toastMessage() }}</p>
        </div>
        <button (click)="toastMessage.set(null)" class="text-white/40 hover:text-white/80 transition-colors ml-lg text-lg leading-none">&times;</button>
      </div>

    </div>
  `,
  styles: [`
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
    
    /* Calendar Grid Lines using our dark border color #282e3d */
    .calendar-grid-bg {
      background-size: 100% 60px;
      background-image: linear-gradient(to bottom, #282e3d 1px, transparent 1px);
    }
    
    .animate-slideIn {
      animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    .animate-fadeIn {
      animation: fadeIn 0.2s ease-out forwards;
    }
    .toast-notification {
      animation: toastSlideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    
    @keyframes slideIn {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes toastSlideIn {
      from { transform: translateY(-20px) scale(0.9); opacity: 0; }
      to { transform: translateY(0) scale(1); opacity: 1; }
    }
  `]
})
export class CitasComponent implements OnInit, OnDestroy {
  citas = signal<Cita[]>([]);
  mascotas = signal<Mascota[]>([]);
  veterinarios = signal<Veterinario[]>([]);
  servicios = signal<Servicio[]>([]);

  // Selected date in picker
  selectedDate: Date = new Date();
  currentDate: Date = new Date();
  weekDays: Date[] = [];
  
  // Hours grid parameters
  hourMarkers = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
  
  // Modals state
  isModalOpen = signal(false);
  isStateModalOpen = signal(false);

  activeCita: Cita = this.getEmptyCita();
  
  // State change attributes
  selectedCitaToChangeState: Cita | null = null;
  selectedStateId = 0;
  stateObservation = '';

  // Time indicator state variables
  showTimeIndicator = false;
  timeIndicatorTop = 0;
  private timeIntervalId: any;

  // Autocomplete variables for Mascota
  petSearchQuery = '';
  isPetDropdownOpen = signal(false);

  // Search and Filter variables
  searchTerm = '';
  filterVetId = 0;
  filterEstado = 'TODOS';

  // Expanded Agenda Card
  expandedAgendaCitaId = signal<number | null>(null);

  // Toast state
  toastMessage = signal<string | null>(null);
  toastType = signal<'success' | 'error' | 'warning'>('success');
  private toastTimeout: any;

  // Confirm Modal state
  isConfirmOpen = signal(false);
  confirmTitle = '';
  confirmMessage = '';
  confirmCallback: (() => void) | null = null;

  constructor(
    private dataService: DataService,
    public authService: AuthService
  ) {
    this.currentDate.setHours(0,0,0,0);
    this.selectedDate = new Date(this.currentDate);
  }

  ngOnInit(): void {
    this.generateWeekDays();
    this.loadCitas();
    this.loadMascotas();
    this.loadVeterinarios();
    this.loadServicios();
    
    this.updateTimeIndicator();
    this.timeIntervalId = setInterval(() => {
      this.updateTimeIndicator();
    }, 60000); // Update every minute
  }

  ngOnDestroy(): void {
    if (this.timeIntervalId) {
      clearInterval(this.timeIntervalId);
    }
  }

  generateWeekDays(): void {
    const startOfWeek = this.getMonday(this.currentDate);
    this.weekDays = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      this.weekDays.push(d);
    }
  }

  getMonday(d: Date): Date {
    const date = new Date(d);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1); // Adjust when Sunday
    const monday = new Date(date.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday;
  }

  previousWeek(): void {
    this.currentDate.setDate(this.currentDate.getDate() - 7);
    this.generateWeekDays();
    this.selectedDate = new Date(this.currentDate);
  }

  nextWeek(): void {
    this.currentDate.setDate(this.currentDate.getDate() + 7);
    this.generateWeekDays();
    this.selectedDate = new Date(this.currentDate);
  }

  goToday(): void {
    this.currentDate = new Date();
    this.currentDate.setHours(0,0,0,0);
    this.generateWeekDays();
    this.selectedDate = new Date(this.currentDate);
  }

  selectDate(day: Date): void {
    this.selectedDate = new Date(day);
  }

  isSelectedDate(day: Date): boolean {
    return day.getDate() === this.selectedDate.getDate() && 
           day.getMonth() === this.selectedDate.getMonth() &&
           day.getFullYear() === this.selectedDate.getFullYear();
  }

  getCalendarTitle(): string {
    if (this.weekDays.length === 0) return '';
    const first = this.weekDays[0];
    const last = this.weekDays[6];
    
    const options: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    if (first.getMonth() === last.getMonth()) {
      return first.toLocaleDateString('es-PE', options);
    }
    return `${first.toLocaleDateString('es-PE', { month: 'short' })} - ${last.toLocaleDateString('es-PE', options)}`;
  }

  getDayName(day: Date): string {
    const names = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    return names[day.getDay()];
  }

  getDayNameShort(day: Date): string {
    const names = ['Dom', 'Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'];
    return names[day.getDay()];
  }

  isToday(day: Date): boolean {
    const today = new Date();
    return day.getDate() === today.getDate() && 
           day.getMonth() === today.getMonth() &&
           day.getFullYear() === today.getFullYear();
  }

  isWeekend(day: Date): boolean {
    const d = day.getDay();
    return d === 0 || d === 6; // Sunday or Saturday
  }

  loadCitas(): void {
    this.dataService.getCitas(0, 100).subscribe({
      next: (res) => {
        if (res.success && res.data && res.data.content) {
          this.citas.set(res.data.content);
        }
      }
    });
  }

  loadMascotas(): void {
    this.dataService.getMascotas(0, 100).subscribe({
      next: (res) => {
        if (res.success && res.data && res.data.content) {
          this.mascotas.set(res.data.content.filter(m => m.estado));
        }
      }
    });
  }

  loadVeterinarios(): void {
    this.dataService.getVeterinarios(0, 100).subscribe({
      next: (res) => {
        if (res.success && res.data && res.data.content) {
          this.veterinarios.set(res.data.content.filter(v => v.estado));
        }
      }
    });
  }

  loadServicios(): void {
    this.dataService.getServicios().subscribe({
      next: (res) => {
        if (res.success) {
          this.servicios.set(res.data);
        }
      }
    });
  }

  // Filters logic
  getFilteredCitas(): Cita[] {
    let list = this.citas();
    
    // Filter by search term
    const term = this.searchTerm.trim().toLowerCase();
    if (term) {
      list = list.filter(c => {
        const pet = c.nombreMascota?.toLowerCase() || '';
        const vet = c.nombreVeterinario?.toLowerCase() || '';
        const svc = c.nombreServicio?.toLowerCase() || '';
        const mot = c.motivo?.toLowerCase() || '';
        const petObj = this.mascotas().find(m => m.idMascota === c.idMascota);
        const owner = petObj?.nombreCliente?.toLowerCase() || '';
        return pet.includes(term) || vet.includes(term) || svc.includes(term) || mot.includes(term) || owner.includes(term);
      });
    }
    
    // Filter by veterinarian
    if (this.filterVetId > 0) {
      list = list.filter(c => c.idVeterinario === this.filterVetId);
    }
    
    // Filter by state
    if (this.filterEstado !== 'TODOS') {
      list = list.filter(c => c.estadoCita === this.filterEstado);
    }
    
    return list;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.filterVetId = 0;
    this.filterEstado = 'TODOS';
  }

  getCitasForDay(day: Date): Cita[] {
    return this.getFilteredCitas().filter(cita => {
      if (!cita.fechaHora) return false;
      const cDate = new Date(cita.fechaHora);
      return cDate.getDate() === day.getDate() && 
             cDate.getMonth() === day.getMonth() &&
             cDate.getFullYear() === day.getFullYear();
    });
  }

  getEventTop(fechaHora: string): number {
    if (!fechaHora) return 0;
    const date = new Date(fechaHora);
    const hour = date.getHours();
    const minute = date.getMinutes();
    
    // Start hour is 08:00 AM. 1 hour = 60px height.
    const relativeHour = hour - 8;
    const top = (relativeHour * 60) + minute + 30; // +30px offset for top day text headers
    return Math.max(0, top);
  }

  getHourOnly(fechaHora: string): string {
    if (!fechaHora) return '';
    const date = new Date(fechaHora);
    return date.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false });
  }

  updateTimeIndicator(): void {
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    
    if (hour >= 8 && hour < 18) {
      this.showTimeIndicator = true;
      const relativeHour = hour - 8;
      this.timeIndicatorTop = (relativeHour * 60) + minute + 30;
    } else {
      this.showTimeIndicator = false;
    }
  }

  getEventClass(status?: string): string {
    switch (status) {
      case 'ATENDIDA':
        return 'bg-gradient-to-br from-emerald-500/20 to-teal-500/5 border-emerald-500 text-emerald-300 hover:border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.05)]';
      case 'PROGRAMADA':
        return 'bg-gradient-to-br from-amber-500/20 to-orange-500/5 border-amber-500 text-amber-300 hover:border-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.05)]';
      case 'REPROGRAMADA':
        return 'bg-gradient-to-br from-indigo-500/20 to-purple-500/5 border-indigo-500 text-indigo-300 hover:border-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.05)]';
      case 'CANCELADA':
        return 'bg-gradient-to-br from-rose-500/10 to-red-500/5 border-rose-500 text-rose-300/80 opacity-50 hover:opacity-75 line-through';
      default:
        return 'bg-surface border-outline-variant text-on-surface-variant';
    }
  }

  getAgendaCardClass(cita: Cita): string {
    switch (cita.estadoCita) {
      case 'ATENDIDA':
        return 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/55 hover:shadow-[0_4px_16px_rgba(16,185,129,0.04)]';
      case 'PROGRAMADA':
        return 'border-amber-500/30 bg-amber-500/5 hover:border-amber-500/55 hover:shadow-[0_4px_16px_rgba(245,158,11,0.04)]';
      case 'REPROGRAMADA':
        return 'border-indigo-500/30 bg-indigo-500/5 hover:border-indigo-500/55 hover:shadow-[0_4px_16px_rgba(99,102,241,0.04)]';
      case 'CANCELADA':
        return 'border-rose-500/20 bg-rose-500/5 hover:border-rose-500/40 opacity-70';
      default:
        return 'border-outline-variant bg-surface-container hover:border-outline-variant-high';
    }
  }

  getBadgeClass(status?: string): string {
    switch (status) {
      case 'ATENDIDA':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'PROGRAMADA':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'REPROGRAMADA':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      case 'CANCELADA':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-surface-container text-on-surface-variant border-outline-variant';
    }
  }

  getBadgeDotClass(status?: string): string {
    switch (status) {
      case 'ATENDIDA':
        return 'bg-emerald-500';
      case 'PROGRAMADA':
        return 'bg-amber-500';
      case 'REPROGRAMADA':
        return 'bg-indigo-500';
      case 'CANCELADA':
        return 'bg-rose-500';
      default:
        return 'bg-outline';
    }
  }

  formatDateHeader(date: Date): string {
    return date.toLocaleDateString('es-PE', { weekday: 'long', day: '2-digit', month: 'short' });
  }

  getEmptyCita(): Cita {
    return {
      idMascota: 0,
      idVeterinario: 0,
      idServicio: 0,
      fechaHora: '',
      motivo: '',
      observaciones: ''
    };
  }

  // Expanded Agenda Panel trigger
  toggleAgendaExpand(idCita: number): void {
    if (this.expandedAgendaCitaId() === idCita) {
      this.expandedAgendaCitaId.set(null);
    } else {
      this.expandedAgendaCitaId.set(idCita);
    }
  }

  // Helper getters for enhanced information
  getOwnerName(idMascota: number): string {
    const m = this.mascotas().find(p => p.idMascota === idMascota);
    return m?.nombreCliente || 'Sin dueño';
  }

  getPetBreed(idMascota: number): string {
    const m = this.mascotas().find(p => p.idMascota === idMascota);
    if (!m) return '';
    return `${m.nombreEspecie || ''} (${m.nombreRaza || ''})`;
  }

  getServicioPrecio(idServicio: number): string {
    const s = this.servicios().find(svc => svc.idServicio === idServicio);
    return s ? `S/ ${s.precio.toFixed(2)}` : '';
  }

  getVeterinarioEspecialidad(idVeterinario: number): string {
    const v = this.veterinarios().find(vet => vet.idVeterinario === idVeterinario);
    return v?.especialidad || 'General';
  }

  getServiceIcon(serviceName?: string): string {
    if (!serviceName) return 'pets';
    const name = serviceName.toLowerCase();
    if (name.includes('vacun') || name.includes('vacuna')) return 'vaccines';
    if (name.includes('cirug') || name.includes('operac') || name.includes('quirurg')) return 'healing';
    if (name.includes('peluquer') || name.includes('baño') || name.includes('corte') || name.includes('estetic') || name.includes('higiene')) return 'content_cut';
    if (name.includes('desparasit')) return 'shield';
    if (name.includes('consult') || name.includes('chequeo') || name.includes('atencion')) return 'stethoscope';
    return 'pets';
  }

  // Autocomplete helper methods
  filteredMascotas(): Mascota[] {
    const q = this.petSearchQuery.toLowerCase().trim();
    const list = this.mascotas();
    if (!q) {
      return list.slice(0, 10);
    }
    return list.filter(m => 
      m.nombre.toLowerCase().includes(q) || 
      (m.nombreCliente?.toLowerCase() || '').includes(q)
    ).slice(0, 10);
  }

  selectMascota(m: Mascota): void {
    this.activeCita.idMascota = m.idMascota!;
    this.petSearchQuery = `${m.nombre} (Dueño: ${m.nombreCliente || 'Sin dueño'})`;
    this.isPetDropdownOpen.set(false);
  }

  clearMascotaSelection(): void {
    this.activeCita.idMascota = 0;
    this.petSearchQuery = '';
    this.isPetDropdownOpen.set(true);
  }

  onPetSearchBlur(): void {
    setTimeout(() => {
      this.isPetDropdownOpen.set(false);
      const current = this.mascotas().find(m => m.idMascota === this.activeCita.idMascota);
      if (current) {
        this.petSearchQuery = `${current.nombre} (Dueño: ${current.nombreCliente || 'Sin dueño'})`;
      } else {
        this.activeCita.idMascota = 0;
        this.petSearchQuery = '';
      }
    }, 200);
  }

  // Toast state triggers
  showToast(message: string, type: 'success' | 'error' | 'warning' = 'success'): void {
    if (this.toastTimeout) {
      clearTimeout(this.toastTimeout);
    }
    this.toastMessage.set(message);
    this.toastType.set(type);
    this.toastTimeout = setTimeout(() => {
      this.toastMessage.set(null);
    }, 4000);
  }

  // Custom Confirmation Dialog triggers
  showConfirm(title: string, message: string, callback: () => void): void {
    this.confirmTitle = title;
    this.confirmMessage = message;
    this.confirmCallback = callback;
    this.isConfirmOpen.set(true);
  }

  closeConfirm(): void {
    this.isConfirmOpen.set(false);
    this.confirmCallback = null;
  }

  executeConfirm(): void {
    if (this.confirmCallback) {
      this.confirmCallback();
    }
    this.closeConfirm();
  }

  // Add / Schedule Cita Modal methods
  openAddModal(): void {
    this.activeCita = this.getEmptyCita();
    this.petSearchQuery = '';
    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
  }

  saveCita(): void {
    if (!this.activeCita.idMascota || this.activeCita.idMascota <= 0) {
      this.showToast('Por favor, seleccione un paciente (mascota) válido de la lista sugerida.', 'warning');
      return;
    }

    this.dataService.createCita(this.activeCita).subscribe({
      next: (res) => {
        if (res.success) {
          this.showToast('Cita programada con éxito.', 'success');
          this.loadCitas();
          this.closeModal();
        } else {
          this.showToast('Error al programar la cita: ' + res.message, 'error');
        }
      },
      error: (err) => {
        this.showToast('Error al conectar con el servidor.', 'error');
      }
    });
  }

  cancelCitaDirect(cita: Cita): void {
    this.showConfirm(
      'Cancelar Cita',
      `¿Está seguro de que desea cancelar la cita para la mascota ${cita.nombreMascota}? Esta acción no se puede deshacer.`,
      () => {
        this.dataService.deleteCita(cita.idCita!).subscribe({
          next: (res) => {
            if (res.success) {
              this.showToast('Cita cancelada con éxito.', 'success');
              this.loadCitas();
            } else {
              this.showToast('Error al cancelar la cita: ' + res.message, 'error');
            }
          },
          error: (err) => {
            this.showToast('Error al cancelar la cita.', 'error');
          }
        });
      }
    );
  }

  attendCitaDirect(cita: Cita): void {
    this.dataService.changeCitaEstado(cita.idCita!, 2, 'Atendido desde la agenda diaria.').subscribe({
      next: (res) => {
        if (res.success) {
          this.showToast(`Cita de ${cita.nombreMascota} marcada como ATENDIDA.`, 'success');
          this.loadCitas();
        } else {
          this.showToast('Error al cambiar el estado: ' + res.message, 'error');
        }
      },
      error: (err) => {
        this.showToast('Error al actualizar el estado de la cita.', 'error');
      }
    });
  }

  // State Change Modals
  openStateModal(cita: Cita): void {
    this.selectedCitaToChangeState = cita;
    this.selectedStateId = 0;
    this.stateObservation = '';
    this.isStateModalOpen.set(true);
  }

  closeStateModal(): void {
    this.isStateModalOpen.set(false);
  }

  saveStateChange(): void {
    if (!this.selectedCitaToChangeState) return;
    const id = this.selectedCitaToChangeState.idCita!;
    
    this.dataService.changeCitaEstado(id, this.selectedStateId, this.stateObservation).subscribe({
      next: (res) => {
        if (res.success) {
          this.showToast('Estado de la cita actualizado con éxito.', 'success');
          this.loadCitas();
          this.closeStateModal();
        } else {
          this.showToast('Error al actualizar el estado: ' + res.message, 'error');
        }
      },
      error: (err) => {
        this.showToast('Error al actualizar el estado de la cita.', 'error');
      }
    });
  }
}
