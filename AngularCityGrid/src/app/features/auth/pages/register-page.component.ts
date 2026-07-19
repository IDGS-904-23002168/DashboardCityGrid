import { Component } from '@angular/core';

@Component({
  selector: 'app-register-page',
  standalone: true,
  template: `
    <div class="flex h-screen w-screen overflow-hidden">

      <!-- LEFT PANEL -->
      <div class="w-[38%] relative overflow-hidden flex flex-col items-center pt-16 pb-12 px-8 text-white"
           style="background: linear-gradient(160deg, #0b1f2a 0%, #0e2b3a 100%);">

        <div class="absolute w-[260px] h-[260px] rounded-full -top-20 -right-20" style="background: rgba(255,255,255,0.03);"></div>
        <div class="absolute w-[220px] h-[220px] rounded-full -bottom-24 -left-16" style="background: rgba(255,255,255,0.03);"></div>

        <div class="flex flex-col items-center z-10">
          <div class="text-[28px] font-bold">
            <span class="text-white">City</span>
            <span style="color: #2fbfae;">Grid</span>
          </div>
          <div class="mt-6 text-sm" style="color: #c7d3d6;">Ciudad Inteligente</div>
          <div class="mt-2.5 text-xs text-center leading-relaxed" style="color: #8fa0a4;">
            Sistema Inteligente de Gestión<br>Sustentable
          </div>
        </div>

        <div class="mt-14 w-full flex flex-col gap-3.5 z-10">
          <div class="flex items-center gap-3 px-4 py-3.5 rounded-lg text-[13px] transition-all duration-200 hover:bg-white/10" style="background: rgba(255,255,255,0.06); color: #e5ecec;">
            <span class="text-base">🔒</span>
            <span>Acceso seguro y cifrado</span>
          </div>
          <div class="flex items-center gap-3 px-4 py-3.5 rounded-lg text-[13px] transition-all duration-200 hover:bg-white/10" style="background: rgba(255,255,255,0.06); color: #e5ecec;">
            <span class="text-base">📊</span>
            <span>Monitoreo en tiempo real</span>
          </div>
          <div class="flex items-center gap-3 px-4 py-3.5 rounded-lg text-[13px] transition-all duration-200 hover:bg-white/10" style="background: rgba(255,255,255,0.06); color: #e5ecec;">
            <span class="text-base">🌿</span>
            <span>Gestión sustentable</span>
          </div>
        </div>

      </div>

      <!-- RIGHT PANEL -->
      <div class="w-[62%] flex items-center justify-center" style="background: #eef1f0;">

        <div class="w-full max-w-[420px] text-center">

          <div class="text-2xl font-bold" style="color: #16323a;">Crear cuenta nueva</div>
          <div class="mt-2 mb-7 text-[13px]" style="color: #8b9a9c;">
            Regístrate para acceder al sistema de gestión
          </div>

          <div class="bg-white rounded-[14px] p-8 text-left shadow-lg" style="box-shadow: 0 8px 24px rgba(0,0,0,0.06);">

            <label class="block text-[13px] font-semibold mb-2" style="color: #2c3e42;">Nombre completo</label>
            <div class="flex items-center gap-2.5 px-3.5 py-3 rounded-lg mb-5" style="background: #f4f6f5;">
              <span class="text-sm" style="color: #9aa5a5;">👤</span>
              <input type="text" placeholder="Tu nombre completo"
                     class="w-full bg-transparent border-none outline-none text-sm text-gray-800 placeholder-gray-400">
            </div>

            <label class="block text-[13px] font-semibold mb-2" style="color: #2c3e42;">Correo electrónico</label>
            <div class="flex items-center gap-2.5 px-3.5 py-3 rounded-lg mb-5" style="background: #f4f6f5;">
              <span class="text-sm" style="color: #9aa5a5;">✉️</span>
              <input type="text" placeholder="correo&#64;ejemplo.com"
                     class="w-full bg-transparent border-none outline-none text-sm text-gray-800 placeholder-gray-400">
            </div>

            <label class="block text-[13px] font-semibold mb-2" style="color: #2c3e42;">Contraseña</label>
            <div class="flex items-center gap-2.5 px-3.5 py-3 rounded-lg mb-5" style="background: #f4f6f5;">
              <span class="text-sm" style="color: #9aa5a5;">🔒</span>
              <input type="password" placeholder="Mínimo 8 caracteres"
                     class="w-full bg-transparent border-none outline-none text-sm text-gray-800 placeholder-gray-400">
              <span class="text-sm cursor-pointer" style="color: #9aa5a5;">👁</span>
            </div>

            <label class="block text-[13px] font-semibold mb-2" style="color: #2c3e42;">Confirmar contraseña</label>
            <div class="flex items-center gap-2.5 px-3.5 py-3 rounded-lg mb-5" style="background: #f4f6f5;">
              <span class="text-sm" style="color: #9aa5a5;">🔒</span>
              <input type="password" placeholder="Repite la contraseña"
                     class="w-full bg-transparent border-none outline-none text-sm text-gray-800 placeholder-gray-400">
            </div>

            <button class="w-full py-3.5 rounded-lg text-sm font-semibold text-white border-none cursor-pointer mt-1 transition-all duration-150 hover:brightness-110 active:scale-95"
                    style="background: #16a99a;">
              Crear cuenta →
            </button>

            <div class="text-center text-[11px] mt-4" style="color: #a3adae;">
              ¿Ya tienes cuenta?
              <a href="#" class="transition-colors duration-150 hover:text-teal-700" style="color: #2fa89a; text-decoration: none;">Inicia sesión</a>
            </div>

          </div>

        </div>

      </div>

    </div>
  `
})
export class RegisterPageComponent {}
