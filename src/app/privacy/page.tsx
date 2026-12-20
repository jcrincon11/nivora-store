import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="container doc">
      <h1>Política de datos.</h1>

      <div className="doc__body">
        <div>
          <h2>Responsable del Tratamiento</h2>
          <p>931 Athletic Studio, con domicilio principal en Bogotá, Colombia, es la entidad responsable del tratamiento de sus datos personales. Para cualquier consulta relacionada con el manejo de sus datos, puede contactarnos a través de nuestro formulario de contacto en el sitio web.</p>
        </div>

        <div>
          <h2>Datos que Recopilamos</h2>
          <ul>
            <li>Información de identificación personal (nombre, correo electrónico).</li>
            <li>Información de envío y facturación (dirección, ciudad, departamento).</li>
            <li>Información de pago (no almacenamos datos de tarjetas de crédito).</li>
            <li>Datos de navegación y uso del sitio web (cookies, dirección IP).</li>
            <li>Historial de pedidos y preferencias de compra.</li>
          </ul>
        </div>

        <div>
          <h2>Finalidad del Tratamiento</h2>
          <p>Sus datos personales son utilizados para:</p>
          <ul>
            <li>Procesar y gestionar sus pedidos.</li>
            <li>Comunicarnos con usted sobre el estado de su pedido.</li>
            <li>Enviarle información sobre nuestros productos, promociones y novedades (solo si ha dado su consentimiento).</li>
            <li>Mejorar nuestros servicios y experiencia de usuario.</li>
            <li>Cumplir con obligaciones legales y fiscales.</li>
          </ul>
        </div>

        <div>
          <h2>Base Legal</h2>
          <p>El tratamiento de sus datos se realiza con base en la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, así como en su consentimiento expreso para el envío de comunicaciones comerciales.</p>
        </div>

        <div>
          <h2>Derechos del Titular</h2>
          <p>Como titular de sus datos personales, usted tiene derecho a:</p>
          <ul>
            <li>Conocer, actualizar y rectificar sus datos personales.</li>
            <li>Solicitar prueba de la autorización otorgada.</li>
            <li>Ser informado sobre el uso de sus datos.</li>
            <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
            <li>Revocar la autorización y solicitar la supresión del dato.</li>
          </ul>
        </div>

        <div>
          <h2>Seguridad de los Datos</h2>
          <p>Implementamos medidas técnicas y organizativas adecuadas para proteger sus datos personales contra el acceso no autorizado, la alteración, divulgación o destrucción. Las contraseñas se almacenan encriptadas y los datos de pago son procesados por pasarelas de pago certificadas.</p>
        </div>

        <div>
          <h2>Cookies</h2>
          <p>Utilizamos cookies propias y de terceros para mejorar la experiencia de usuario, analizar el tráfico del sitio y personalizar el contenido. Puede configurar su navegador para rechazar las cookies, aunque esto puede afectar la funcionalidad del sitio.</p>
        </div>

        <div>
          <h2>Modificaciones</h2>
          <p>931 Athletic Studio se reserva el derecho de actualizar esta política en cualquier momento. Las modificaciones serán publicadas en esta página con la fecha de última actualización.</p>
          <p>Última actualización: {new Date().getFullYear()}</p>
        </div>
      </div>

      <div>
        <div className="doc__links">
          <div>
            <div>
              <p className="doc__label">Legal</p>
              <Link href="/terms" className="link">Términos &amp; Condiciones</Link>
            </div>
            <div>
              <p className="doc__label">Cuenta</p>
              <Link href="/auth/register" className="link">Registro</Link>
              <Link href="/contact" className="link">Contacto</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
