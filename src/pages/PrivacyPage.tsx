import { Link } from 'react-router-dom';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { routes } from '@/lib/routes';

export function PrivacyPage() {
  useDocumentMeta({
    title: 'Política de privacidad',
    description: 'Datos, almacenamiento local y derechos de privacidad en la demostración de CUMBRE.',
  });

  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-12 sm:py-16">
      <p className="text-caption uppercase tracking-widest text-muted">Información legal</p>
      <h1 className="mt-3 font-display text-heading-lg text-text">Política de privacidad</h1>
      <p className="mt-3 text-caption text-muted">Actualizada el 17 de setiembre de 2026</p>
      <div className="mt-8 rounded-md border border-border bg-surface-2 p-5 text-body-sm text-text">
        CUMBRE es una demostración ficticia, no una tienda en operación. Utiliza datos de prueba:
        no ingreses contraseñas que uses en otros servicios, direcciones reales ni datos bancarios.
        Este documento describe la demo; no certifica su cumplimiento para una operación comercial.
      </div>
      <div className="mt-10 space-y-8 text-body-sm leading-relaxed text-muted">
        <section>
          <h2 className="mb-3 font-display text-heading-sm text-text">1. Alcance y responsable</h2>
          <p>La marca CUMBRE y el correo hola@cumbre.demo son ficticios; este correo no es un canal
            operativo para solicitudes. Antes de habilitar una tienda real, el operador debe identificar
            al responsable del tratamiento, su razón social, domicilio y un canal efectivo de atención.</p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-heading-sm text-text">2. Datos y finalidades</h2>
          <p>El navegador conserva el carrito, favoritos y preferencias de interfaz. Si creas una cuenta
            de prueba, guarda el perfil, una representación derivada de la contraseña para el acceso local,
            la sesión y las direcciones y referencias de pago que decidas registrar. El checkout utiliza
            los datos introducidos para simular un pedido y mostrar su confirmación. Las referencias de
            pago no contienen números completos de tarjeta ni CVV y no permiten realizar cobros.</p>
          <p className="mt-3">La cuenta no es necesaria para explorar el catálogo. No se procesan pagos
            ni se envían correos transaccionales reales. Estas funciones locales no ofrecen la seguridad
            de un servicio de autenticación de producción.</p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-heading-sm text-text">3. Conservación y servicios externos</h2>
          <p>Los datos persistentes permanecen en localStorage hasta que los elimines o el navegador los
            borre; cerrar sesión no elimina la cuenta. La confirmación temporal se conserva en
            sessionStorage durante la sesión de la pestaña. Quien tenga acceso a tu perfil del navegador
            podría acceder a estos datos.</p>
          <p className="mt-3">El alojamiento del sitio puede recibir datos técnicos de conexión, como
            dirección IP y agente de usuario. Los enlaces a redes sociales te llevan a servicios con sus
            propias políticas. Antes de un lanzamiento real deben documentarse el alojamiento, sus plazos
            de conservación, los encargados y las eventuales transferencias internacionales.</p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-heading-sm text-text">4. Marco peruano y consentimiento</h2>
          <p>El marco de referencia es la Ley N.º 29733, Ley de Protección de Datos Personales, y su
            Reglamento aprobado por el Decreto Supremo N.º 016-2024-JUS. Una operación real debe
            informar las finalidades y la base jurídica de cada tratamiento y obtener consentimiento
            previo, informado, expreso e inequívoco cuando corresponda. Navegar o cerrar un aviso
            informativo no constituye consentimiento para publicidad o seguimiento.</p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-heading-sm text-text">5. Control de tus datos y derechos ARCO</h2>
          <p>Puedes editar el perfil y gestionar las direcciones y referencias guardadas desde tu cuenta.
            Para eliminar todos los datos locales de esta demo, utiliza la opción de borrar datos de este
            sitio en tu navegador; se perderán también el carrito, los favoritos y las cuentas de prueba.</p>
          <p className="mt-3">La normativa peruana reconoce los derechos de acceso, rectificación,
            cancelación y oposición. Consulta los procedimientos y canales oficiales de la{' '}
            <a href="https://www.gob.pe/anpd" className="text-text underline underline-offset-4">
              Autoridad Nacional de Protección de Datos Personales
            </a>. Una tienda real debe habilitar un canal verificable para ejercerlos; esta demo no
            recibe ni tramita solicitudes.</p>
        </section>
        <section>
          <h2 className="mb-3 font-display text-heading-sm text-text">6. Información relacionada</h2>
          <p>Consulta la{' '}
            <Link to={routes.cookies()} className="text-text underline underline-offset-4">política de cookies y almacenamiento</Link>
            {' '}y los{' '}
            <Link to={routes.terms()} className="text-text underline underline-offset-4">términos de uso</Link>.
            Cualquier incorporación de analítica, publicidad o servicios de pago exige revisar estos
            documentos y los controles técnicos antes de activarla.</p>
        </section>
      </div>
    </article>
  );
}
