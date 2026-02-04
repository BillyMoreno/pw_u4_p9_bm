<template>
  <div class="login-container">
    <div class="login-card">
      <h3>Sistema de Matrícula</h3>
      <p class="subtitle">Acceso Administrativo</p>
      
      <form @submit.prevent="login" class="login-form">
        <div class="form-group">
          <label>Usuario:</label>
          <input 
            v-model="formulario.usuario" 
            type="text" 
            placeholder="Ingrese su usuario"
            required
            autocomplete="username"
          />
        </div>
        
        <div class="form-group">
          <label>Contraseña:</label>
          <input 
            v-model="formulario.contrasena" 
            type="password" 
            placeholder="Ingrese su contraseña"
            required
            autocomplete="current-password"
          />
        </div>
        
        <button type="submit" :disabled="loading" class="login-button">
          <span v-if="loading">Iniciando sesión...</span>
          <span v-else>Ingresar al Sistema</span>
        </button>
      </form>
      
      <div v-if="mensaje" :class="['mensaje', tipo]">
        {{ mensaje }}
      </div>
      
      <div class="login-footer">
        <p>Credenciales válidas para esta sesión.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginComponent",
  data() {
    return {
      formulario: {
        usuario: '',
        contrasena: ''
      },
      mensaje: null,
      tipo: null,
      loading: false
    };
  },
  methods: {
    async login() {
      this.loading = true;
      this.mensaje = null;
      
      try {
        // Validación básica: los campos no deben estar vacíos
        if (!this.formulario.usuario.trim() || !this.formulario.contrasena.trim()) {
          this.mensaje = 'Por favor complete todos los campos.';
          this.tipo = 'error';
          this.loading = false;
          return;
        }
        
        // Simular validación exitosa (SIEMPRE funciona)
        await this.simularLogin();
        
        this.mensaje = '¡Acceso autorizado! Redirigiendo...';
        this.tipo = 'exito';
        
        // Redirigir después de login exitoso
        setTimeout(() => {
          this.$router.push('/estudiantes');
        }, 1000);
        
      } catch (error) {
        // En teoría nunca debería llegar aquí, pero por si acaso
        this.mensaje = 'Error de autenticación. Verifique sus credenciales.';
        this.tipo = 'error';
        this.formulario.contrasena = '';
      } finally {
        this.loading = false;
      }
    },
    
    simularLogin() {
      return new Promise((resolve) => {
        // Siempre resuelve exitosamente después de 500ms
        setTimeout(() => {
          // Guardar en localStorage para simular sesión
          localStorage.setItem('usuario', this.formulario.usuario);
          localStorage.setItem('autenticado', 'true');
          localStorage.setItem('rol', 'admin');
          resolve();
        }, 500);
      });
    }
  },
  mounted() {
    // Si ya está "autenticado", redirigir al dashboard
    if (localStorage.getItem('autenticado') === 'true') {
      this.$router.push('/estudiantes');
    }
  }
};
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

h3 {
  margin: 0 0 10px;
  font-size: 24px;
  color: #333;
  text-align: center;
}

.subtitle {
  color: #666;
  text-align: center;
  margin-bottom: 30px;
  font-size: 14px;
}

.login-form {
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #555;
  font-weight: 500;
  font-size: 14px;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.login-button {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
}

.login-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.mensaje {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  text-align: center;
}

.mensaje.exito {
  background: #d1fae5;
  color: #065f46;
  border: 1px solid #a7f3d0;
}

.mensaje.error {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.login-footer {
  text-align: center;
  font-size: 12px;
  color: #666;
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.login-footer p {
  margin: 0;
}
</style>