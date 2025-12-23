package com.dp.ficha.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.dp.ficha.dto.ReporteGeneralDTO;
import com.dp.ficha.dto.ReporteSeccion1DTO;
import com.dp.ficha.dto.ReporteSeccion2DTO;
import com.dp.ficha.repository.Ficha1Repository;
import com.dp.ficha.repository.Ficha2Repository;
import com.dp.ficha.repository.FichaRepository;

@Service
public class ReporteService {

    private final FichaRepository fichaRepository;
    private final Ficha1Repository ficha1Repository; 
    private final Ficha2Repository ficha2Repository; 


    @Autowired
    public ReporteService(FichaRepository fichaRepository, Ficha1Repository ficha1Repository, Ficha2Repository ficha2Repository) {
        this.fichaRepository = fichaRepository;
        this.ficha1Repository = ficha1Repository; 
        this.ficha2Repository = ficha2Repository; 
    }


    public List<ReporteGeneralDTO> obtenerDatosReporteGeneralConsolidado() {
        return fichaRepository.findReporteGeneralConsolidado();
    }


     /**
     * Obtiene los datos para el reporte consolidado de la Sección 1.
     */
    public List<ReporteSeccion1DTO> obtenerDatosConsolidadosSeccion1() {
        return ficha1Repository.findReporteSeccion1Consolidado();
    }


    public List<ReporteSeccion2DTO> obtenerDatosConsolidadosSeccion2() {
        return ficha2Repository.findReporteSeccion2Consolidado();
    }

    // // Simulación (en producción usas tu service real de fechas)
    // private Date getFechaHoraSistema() {
    //     return new Date();
    // }

 //   private final SimpleDateFormat formatter_dma = new SimpleDateFormat("dd-MM-yyyy");

    // public List<ReporteEstadisticoDTO> listarReportes() {
    //     List<ReporteEstadisticoDTO> lista = new ArrayList<>();
    //     lista.add(new ReporteEstadisticoDTO("destination_631", "Reporte 1", generarToken("destination_631")));
    //     lista.add(new ReporteEstadisticoDTO("destination_632", "Reporte 2", generarToken("destination_632")));
    //     lista.add(new ReporteEstadisticoDTO("destination_633", "Reporte 3", generarToken("destination_633")));
    //     // ... sigue hasta el 12 igual que tu versión original
    //     return lista;
    // }

    // private String generarToken(String destino) {
    //     try {
    //         String date = formatter_dma.format(getFechaHoraSistema());
    //         String password = date + "SomeExtraText" + destino;
    //         MessageDigest md = MessageDigest.getInstance("MD5");
    //         byte[] digest = md.digest(password.getBytes());

    //         StringBuilder sb = new StringBuilder();
    //         for (byte b : digest) {
    //             sb.append(String.format("%02x", b));
    //         }

    //         return sb.toString() + "&dst=" + destino;
    //     } catch (Exception e) {
    //         return "";
    //     }
    // }
}
