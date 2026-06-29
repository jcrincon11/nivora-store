import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="max-w-screen-sm mx-auto px-4 py-10">
      <h1 className="text-2xl font-black uppercase tracking-widest mb-6">Política de Datos</h1>

      <div className="text-sm leading-relaxed text-gray-700 space-y-5">
        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Responsable del Tratamiento</h2>
          <p>Nivora SAS, con domicilio principal en Bogotá, Colombia, es la entidad responsable del tratamiento de sus datos personales. Para cualquier consulta relacionada con el manejo de sus datos, puede contactarnos a través de nuestro formulario de contacto en el sitio web.</p>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Datos que Recopilamos</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Información de identificación personal (nombre, correo electrónico).</li>
            <li>Información de envío y facturación (dirección, ciudad, departamento).</li>
            <li>Información de pago (no almacenamos datos de tarjetas de crédito).</li>
            <li>Datos de navegación y uso del sitio web (cookies, dirección IP).</li>
            <li>Historial de pedidos y preferencias de compra.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Finalidad del Tratamiento</h2>
          <p>Sus datos personales son utilizados para:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Procesar y gestionar sus pedidos.</li>
            <li>Comunicarnos con usted sobre el estado de su pedido.</li>
            <li>Enviarle información sobre nuestros productos, promociones y novedades (solo si ha dado su consentimiento).</li>
            <li>Mejorar nuestros servicios y experiencia de usuario.</li>
            <li>Cumplir con obligaciones legales y fiscales.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Base Legal</h2>
          <p>El tratamiento de sus datos se realiza con base en la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, así como en su consentimiento expreso para el envío de comunicaciones comerciales.</p>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Derechos del Titular</h2>
          <p>Como titular de sus datos personales, usted tiene derecho a:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Conocer, actualizar y rectificar sus datos personales.</li>
            <li>Solicitar prueba de la autorización otorgada.</li>
            <li>Ser informado sobre el uso de sus datos.</li>
            <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
            <li>Revocar la autorización y solicitar la supresión del dato.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Seguridad de los Datos</h2>
          <p>Implementamos medidas técnicas y organizativas adecuadas para proteger sus datos personales contra el acceso no autorizado, la alteración, divulgación o destrucción. Las contraseñas se almacenan encriptadas y los datos de pago son procesados por pasarelas de pago certificadas.</p>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Cookies</h2>
          <p>Utilizamos cookies propias y de terceros para mejorar la experiencia de usuario, analizar el tráfico del sitio y personalizar el contenido. Puede configurar su navegador para rechazar las cookies, aunque esto puede afectar la funcionalidad del sitio.</p>
        </div>

        <div>
          <h2 className="font-bold text-black text-sm uppercase tracking-wider mb-2">Modificaciones</h2>
          <p>Nivora SAS se reserva el derecho de actualizar esta política en cualquier momento. Las modificaciones serán publicadas en esta página con la fecha de última actualización.</p>
          <p className="mt-2 text-xs text-gray-400">Última actualización: {new Date().getFullYear()}</p>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-gray-100">
        <div className="bg-black text-white p-4 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-white font-semibold text-[10px] uppercase tracking-widest mb-2">Legal</p>
              <Link href="/terms" className="block text-gray-400 hover:text-white">Términos &amp; Condiciones</Link>
            </div>
            <div>
              <p className="text-white font-semibold text-[10px] uppercase tracking-widest mb-2">Cuenta</p>
              <Link href="/auth/register" className="block text-gray-400 hover:text-white">Registro</Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white mt-1">Contacto</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
