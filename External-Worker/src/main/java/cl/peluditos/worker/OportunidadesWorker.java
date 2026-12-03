
package cl.peluditos.worker;

import org.flowable.external.client.AcquiredExternalWorkerJob;
import org.flowable.external.worker.annotation.FlowableWorker;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;

@Component
public class OportunidadesWorker {

    @Value("${PELUDITOS_BACKEND_URL:http://localhost:8082}")
    private String backendUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    @FlowableWorker(topic = "consultarFechasProximasTopic")
    public void consultarFechasProximas(
            AcquiredExternalWorkerJob job) {

        System.out.println(
            "Consultando fechas especiales desde Flowable"
        );

        String url = backendUrl.replaceAll("/+$", "")
                + "/api/clientes/fechas-proximas";

        ResponseEntity<Object[]> respuesta =
                restTemplate.getForEntity(
                    url,
                    Object[].class
                );

        Object[] clientes = respuesta.getBody();

        if (!respuesta.getStatusCode().is2xxSuccessful()
                || clientes == null) {

            throw new IllegalStateException(
                "No fue posible consultar las fechas especiales"
            );
        }

        System.out.println(
            "Consulta de fechas especiales exitosa"
        );

        System.out.println(
            "Registros encontrados: " + clientes.length
        );
    }
}
