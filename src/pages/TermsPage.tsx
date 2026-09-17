import { LegalLayout, LegalSection } from '@/components/legal/LegalLayout';

export function TermsPage() {
  return (
    <LegalLayout title="Términos y condiciones">
      <LegalSection title="1. Identidad y alcance">
        <p>CUMBRE Tostaduría es una marca ficticia de demostración. No hay un proveedor comercial
          identificado ni un canal de atención operativo; hola@cumbre.demo es ilustrativo. Antes de
          vender deben publicarse la razón social, RUC, domicilio y medios de contacto reales.</p>
      </LegalSection>
      <LegalSection title="2. Uso de la demostración">
        <p>Puedes explorar productos, guardar favoritos y simular pedidos. Crear una cuenta es opcional.
          No uses información personal o financiera real ni contraseñas de otros servicios. Los pedidos
          no originan compras, reservas, cargos, comprobantes tributarios ni envíos reales. Navegar por
          el sitio no equivale a consentir publicidad o tratamientos opcionales de datos.</p>
      </LegalSection>
      <LegalSection title="3. Productos, precios y pagos">
        <p>Los precios se muestran en soles peruanos (S/). El resumen de checkout detalla productos,
          descuentos y envío antes de confirmar la simulación. Las fotografías y existencias son
          referenciales. Visa, Mastercard, American Express, transferencia y Yape se muestran como
          métodos ilustrativos: sus marcas no implican afiliación ni integración con una pasarela.</p>
        <p className="mt-3">En una tienda real, el precio total, tributos, cargos y condiciones deben
          informarse antes de contratar. No deben efectuarse cargos no informados ni sustituciones
          sin acuerdo. Las características ofrecidas y las garantías legales deben respetarse.</p>
      </LegalSection>
      <LegalSection title="4. Entregas y devoluciones">
        <p>Los costos y plazos mostrados en el catálogo, ayuda y checkout forman parte de la simulación.
          La política comercial ilustrativa permite solicitar devoluciones dentro de 30 días desde la
          recepción: café cerrado en su empaque original y equipos o accesorios sin uso. Esta condición
          para devoluciones voluntarias no limita los derechos por defectos, falta de idoneidad o
          incumplimiento de lo ofrecido.</p>
        <p className="mt-3">Antes de operar deben definirse el procedimiento real de devolución,
          responsable de los costos y plazos de reembolso. No se atribuye a estas condiciones un
          derecho general de retracto para toda compra por internet ni se impone renuncia a derechos
          reconocidos por la normativa aplicable.</p>
      </LegalSection>
      <LegalSection title="5. Protección al consumidor y reclamaciones">
        <p>El marco de referencia es la Ley N.º 29571, Código de Protección y Defensa del Consumidor,
          y el Reglamento del Libro de Reclamaciones aprobado por D. S. N.º 011-2011-PCM y sus
          modificatorias. Una tienda operativa debe habilitar el Libro de Reclamaciones que corresponda,
          entregar constancia y responder reclamos y quejas dentro del plazo legal aplicable
          (15 días hábiles, improrrogables).</p>
        <p className="mt-3">Esta demo no tiene un Libro de Reclamaciones operativo: no envíes reclamos
          a su correo ficticio. Un formulario de contacto no lo sustituye. Puedes consultar orientación
          oficial en <a href="https://www.gob.pe/indecopi" className="text-text underline underline-offset-4">Indecopi</a>.
          Las condiciones de uso no excluyen los mecanismos de protección de las autoridades peruanas.</p>
      </LegalSection>
      <LegalSection title="6. Contenido y cambios">
        <p>Las marcas de medios de pago pertenecen a sus respectivos titulares. La demo no otorga
          derechos sobre marcas o fotografías de terceros. Cualquier cambio de funcionalidad deberá
          reflejarse en estos textos; en una operación real, los cambios no pueden desconocer derechos
          adquiridos ni alterar unilateralmente lo ya contratado.</p>
      </LegalSection>
    </LegalLayout>
  );
}

