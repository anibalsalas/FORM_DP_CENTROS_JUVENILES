package com.dp.ficha.controller;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Collections;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.dp.ficha.dto.ReporteEstadisticoDTO;
import com.dp.ficha.service.VariableSistemaLocalService;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/reportes1")
public class ReporteController {

   private static final Logger logger = LoggerFactory.getLogger(ReporteController.class);
    private final VariableSistemaLocalService variableSistemaLocalService;

    @Value("${pentaho.api.url}")
    private String pentahoUrlBase;

    @Value("${pentaho.api.user}")
    private String pentahoUser;

    @Value("${pentaho.api.password}")
    private String pentahoPassword;

    private static final DateTimeFormatter FORMATO_FECHA = DateTimeFormatter.ofPattern("dd-MM-yyyy");

    public ReporteController(VariableSistemaLocalService variableSistemaLocalService) {
        this.variableSistemaLocalService = variableSistemaLocalService;
    }

    @GetMapping("/listar1")
    public List<ReporteEstadisticoDTO> listar() throws NoSuchAlgorithmException {
        return listarReportes();
    }


       @GetMapping("/descargar-excel1")
    public ResponseEntity<byte[]> descargarExcel(
            @RequestParam String valueReporte,
            @RequestParam String tokenReporte) {

        if (valueReporte == null || valueReporte.isEmpty() || tokenReporte == null || tokenReporte.isEmpty()) {
            return ResponseEntity.badRequest().body(null);
        }

        String pentahoUrl = pentahoUrlBase + ":home:asalas:defPublic:ReporteCentrosJuveniles:" 
            + valueReporte + "/report.xls?p_token=" + tokenReporte + "&dst=" + valueReporte;

        HttpHeaders headers = new HttpHeaders();
        headers.setBasicAuth(pentahoUser, pentahoPassword);
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_OCTET_STREAM));

        HttpEntity<Void> entity = new HttpEntity<>(headers);
        RestTemplate restTemplate = new RestTemplate();

        try {
            ResponseEntity<byte[]> pentahoResponse = restTemplate.exchange(
                pentahoUrl, HttpMethod.GET, entity, byte[].class);

            if (pentahoResponse.getStatusCode().is2xxSuccessful()) {
                return ResponseEntity.ok()
                        .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + valueReporte + ".xls\"")
                        .contentType(MediaType.APPLICATION_OCTET_STREAM)
                        .body(pentahoResponse.getBody());
            } else {
                logger.error("Error al obtener el reporte de Pentaho: HTTP {}", pentahoResponse.getStatusCodeValue());
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
            }
        } catch (Exception ex) {
            logger.error("Error al obtener el reporte de Pentaho: {}", ex.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
private List<ReporteEstadisticoDTO> listarReportes() throws NoSuchAlgorithmException {
    try {
        return List.of(


            new ReporteEstadisticoDTO("destination_994", "DATOS GENERALES", obtenToken("destination_994")),
            new ReporteEstadisticoDTO("destination_995", "I. ASPECTOS GENERALES DEL PROGRAMA JUVENILES", obtenToken("destination_995")),
            new ReporteEstadisticoDTO("destination_996", "II. INFRAESTRUCTURA Y SERVICIOS BASICOS", obtenToken("destination_996")),
            new ReporteEstadisticoDTO("destination_997", "III.  PERSONAL – RRHH", obtenToken("destination_997")),
            new ReporteEstadisticoDTO("destination_998", "IV. SEGURIDAD", obtenToken("destination_998")),
            new ReporteEstadisticoDTO("destination_999", "V. SALUD", obtenToken("destination_999")),
            new ReporteEstadisticoDTO("destination_1000", "VI.ALIMENTACIÓN", obtenToken("destination_1000")),
            new ReporteEstadisticoDTO("destination_1001", "VII. CONTACTO CON FAMILIARES", obtenToken("destination_1001")),
            new ReporteEstadisticoDTO("destination_1002", "VIII. TRATAMIENTO DE ADOLESCENTES", obtenToken("destination_1002")),
            new ReporteEstadisticoDTO("destination_1003", "IX. VINCULACION INTERINSTITUCIONAL", obtenToken("destination_1003")),
            new ReporteEstadisticoDTO("destination_1004", "X.  IDENTIFICACION DE NECESIDADES DE INVERSION", obtenToken("destination_1004")),
            new ReporteEstadisticoDTO("destination_1005", "XI.  NIÑOS/AS – SOLO PARA CENTRO JUVENIL SANTA MARGARITA", obtenToken("destination_1005")),
            new ReporteEstadisticoDTO("destination_1006", "XII. INFRAESTRUCTURA Y SERVICIOS BASICOS - TERRENO", obtenToken("destination_1006")),
            new ReporteEstadisticoDTO("destination_1007", "XIII. INFRAESTRUCTURA Y SERVICIOS BASICOS - EDIFICACIÓN", obtenToken("destination_1007")),
            new ReporteEstadisticoDTO("destination_1008", "XIV. INFRAESTRUCTURA Y SERVICIOS BASICOS - SERVICIOS POR EDIFICACIÓN", obtenToken("destination_1008"))
           // new ReporteEstadisticoDTO("destination_1009", "XV. COMUNICACIÓN AL MINISTERIO DE LA MUJER Y POBLACIONES VULNERABLES (MIMP) RESPECTO AL CIAM", obtenToken("destination_1009"))


        );
    } catch (NoSuchAlgorithmException e) {
        logger.error("Error al generar la lista de reportes debido a un problema con el algoritmo de hashing.", e);
        return List.of(); 
    }
}




private String obtenToken(String destino) throws NoSuchAlgorithmException {
    LocalDate fecha = variableSistemaLocalService.getFechaHoraSistema()
            .toInstant()
            .atZone(ZoneId.systemDefault())
            .toLocalDate();

    String password = fecha.format(FORMATO_FECHA) + "SomeExtraText" + destino;

    MessageDigest md = MessageDigest.getInstance("MD5");
    md.update(password.getBytes());
    byte[] byteData = md.digest();

    StringBuilder sb = new StringBuilder();
    for (byte b : byteData) {
        sb.append(String.format("%02x", b));
    }

   return sb.toString();
}

}



