import { LegalLayout, LegalSection } from '@/components/legal/LegalLayout';
import { Link } from 'react-router-dom';
import { routes } from '@/lib/routes';

export function CookiesPage() {
  return (
    <LegalLayout title="Política de cookies y almacenamiento">
      <LegalSection title="1. Cookies y almacenamiento local">
        <p>Una cookie es un dato que el navegador puede enviar al servidor con sus peticiones.
          localStorage y sessionStorage son mecanismos diferentes: guardan datos en el navegador
          y no los envían automáticamente al servidor. Esta demo utiliza estos dos mecanismos
          para sus funciones locales; no incorpora cookies de analítica ni publicidad de seguimiento.</p>
      </LegalSection>
      <LegalSection title="2. Qué se guarda y por cuánto tiempo">
        <ul className="list-disc space-y-3 pl-5">
          <li>Carrito, favoritos y preferencias: permiten recuperar tus selecciones entre visitas.</li>
          <li>Cuenta demo y sesión: perfil, credencial derivada de la contraseña y datos que registres,
            incluidas direcciones y referencias de pago. Crear una cuenta es opcional y no es
            imprescindible para consultar el catálogo. No introduzcas datos reales.</li>
          <li>Confirmación del pedido simulado: utiliza sessionStorage durante la sesión de la pestaña.</li>
          <li>Aviso informativo: la clave <code>cumbre.storage-notice.v1</code> recuerda que lo cerraste;
            no guarda consentimiento ni habilita rastreadores.</li>
        </ul>
        <p className="mt-3">Los datos en localStorage permanecen hasta que los elimines o el navegador
          los borre. Cerrar sesión no elimina la cuenta guardada. No hay un plazo automático general
          de caducidad en esta demo.</p>
      </LegalSection>
      <LegalSection title="3. Por qué el aviso no pide aceptar">
        <p>El aviso es informativo, no bloquea la navegación y puedes cerrarlo con «Entendido».
          No ofrecemos botones de aceptar o rechazar porque no hay categorías opcionales de
          seguimiento que activar. Cerrar el aviso no autoriza publicidad ni tratamientos adicionales.</p>
        <p className="mt-3">Si se añaden analítica, píxeles o publicidad, será necesario evaluar su
          tratamiento y bloquear los que requieran consentimiento hasta obtenerlo. Deberán ofrecerse
          opciones claras para rechazar y retirar ese consentimiento, sin confundirlo con el uso de la tienda.</p>
      </LegalSection>
      <LegalSection title="4. Cómo eliminar los datos">
        <p>En la configuración de privacidad de tu navegador, busca los datos de este sitio y elimínalos.
          Esto borra las cuentas de prueba, selecciones y datos locales, y hace que el aviso vuelva a
          mostrarse. También puedes gestionar favoritos, direcciones y referencias desde sus secciones.
          Si bloqueas el almacenamiento, algunas funciones no podrán recordar tus selecciones.</p>
      </LegalSection>
      <LegalSection title="5. Marco peruano y servicios externos">
        <p>La Ley N.º 29733 y su Reglamento aprobado por D. S. N.º 016-2024-JUS regulan el tratamiento
          de datos personales. La obligación de informar y obtener consentimiento, cuando corresponda,
          depende de los datos y finalidades; usar almacenamiento local no exime por sí solo de estas
          obligaciones. Un banner no demuestra cumplimiento legal.</p>
        <p className="mt-3">El alojamiento puede recibir datos técnicos de conexión. Los servicios
          externos accesibles mediante enlaces tienen políticas propias. Consulta la{' '}
          <Link to={routes.privacy()} className="text-text underline underline-offset-4">política de privacidad</Link>
          {' '}para conocer el alcance de esta demostración.</p>
      </LegalSection>
    </LegalLayout>
  );
}
