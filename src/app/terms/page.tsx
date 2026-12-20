import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="container doc">
      <h1>Términos y condiciones.</h1>

      <div className="doc__body">
        <div>
          <h2>Términos Generales</h2>
          <p>Al ingresar a nuestro sitio web <strong>este sitio</strong>, el usuario confirma que acepta publicar estos Términos y Condiciones Generales, junto con todas las demás políticas y principios que rigen este sitio web y que se incorporan aquí por referencia.</p>
          <p>Las promociones y descuentos que se encuentren activas están bajo la responsabilidad de 931 Athletic Studio. Bajo ningún caso las promociones o descuentos activos constituyen una oferta permanente o un compromiso de precios futuros.</p>
        </div>

        <div>
          <p>AL ACCEDER Y USAR ESTE SITIO WEB, EL USUARIO ACEPTA ESTOS TÉRMINOS Y CONDICIONES, LOS CUALES TENDRÁN PLENA VIGENCIA Y EFECTO. POR FAVOR LÉALOS DETENIDAMENTE ANTES DE UTILIZAR LOS SERVICIOS OFRECIDOS.</p>
        </div>

        <div>
          <p>Los contenidos de este sitio/aplicación son proporcionados por 931 Athletic Studio, con dirección principal en Bogotá, Colombia. Queda prohibida la reproducción parcial o total de los contenidos de este sitio sin autorización previa y por escrito de 931 Athletic Studio. El sitio utiliza cookies de terceros para facilitar la navegación.</p>
        </div>

        <div>
          <h2>931 Athletic Studio</h2>
          <p>931 y el isotipo Cima & Ruta son signos distintivos de 931 Athletic Studio. Todos los modelos de prendas digitales o físicos son automáticamente propiedad de 931 Athletic Studio y no pueden ser reproducidos ni comercializados sin autorización expresa y por escrito de 931 Athletic Studio. Las imágenes utilizadas son producción propia o licenciadas legalmente.</p>
        </div>

        <div>
          <h2>Política de Envíos</h2>
          <p>Los pedidos son procesados y despachados en un plazo de 1 a 3 días hábiles después de confirmado el pago. El tiempo de entrega estimado es de 3 a 7 días hábiles dependiendo del destino. Los costos de envío serán calculados al momento del pago. 931 Athletic Studio no se hace responsable por demoras causadas por terceros (transportadoras, aduanas, etc.).</p>
        </div>

        <div>
          <h2>Política de Devoluciones</h2>
          <p>Aceptamos devoluciones dentro de los 15 días calendario siguientes a la recepción del producto, siempre que el artículo esté sin usar, en su embalaje original y con todas las etiquetas. Para iniciar una devolución, contáctanos a través de nuestro formulario de contacto. Los gastos de envío de devolución corren por cuenta del cliente.</p>
        </div>

        <div>
          <h2>Propiedad Intelectual</h2>
          <p>Todo el contenido incluido en este sitio, como texto, gráficos, logotipos, iconos de botones, imágenes, clips de audio, descargas digitales y compilaciones de datos, es propiedad de 931 Athletic Studio o de sus proveedores de contenidos, y está protegido por las leyes colombianas e internacionales de propiedad intelectual.</p>
        </div>

        <div>
          <h2>Limitación de Responsabilidad</h2>
          <p>El uso de este sitio es bajo el único riesgo del usuario. 931 Athletic Studio no será responsable por daños directos, indirectos, incidentales, especiales o consecuentes que resulten del uso o la imposibilidad de uso de nuestros servicios.</p>
        </div>

        <div>
          <h2>Modificaciones</h2>
          <p>931 Athletic Studio se reserva el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web. El uso continuado del sitio después de la publicación de cambios constituirá su aceptación de los mismos.</p>
        </div>
      </div>

      <div>
        <div className="doc__links">
          <div>
            <div>
              <p className="doc__label">Políticas</p>
              <Link href="/privacy" className="link">Política de Datos</Link>
            </div>
            <div>
              <p className="doc__label">Cuenta</p>
              <Link href="/auth/register" className="link">Registro</Link>
              <Link href="/account/orders" className="link">Pedidos</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
