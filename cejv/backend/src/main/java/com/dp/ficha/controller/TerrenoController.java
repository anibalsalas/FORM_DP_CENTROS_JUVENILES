package com.dp.ficha.controller;

import java.time.LocalDate;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.dp.ficha.dto.Edifica3Dto;
import com.dp.ficha.dto.EdificaDto;
import com.dp.ficha.dto.Servicios1Dto;
import com.dp.ficha.dto.TerrenoDetalleDto;
import com.dp.ficha.dto.TerrenoDto;
import com.dp.ficha.entity.EdificaEntity1;
import com.dp.ficha.entity.ServiciosEntity1;
import com.dp.ficha.entity.TerrenoEntity;
import com.dp.ficha.repository.Edifica3Repository;
import com.dp.ficha.repository.EdificaRepository;
import com.dp.ficha.repository.ServiciosRepository;
import com.dp.ficha.repository.TerrenoRepository;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/ficha")
public class TerrenoController {

    @Autowired
    private TerrenoRepository terrenoRepository;

 
    @Autowired
    private EdificaRepository edificaRepository;

    
   @Autowired
    private Edifica3Repository edifica3Repository;
    

    @Autowired
    private ServiciosRepository serviciosRepository;


    @PostMapping("/guardarTerreno")
    public ResponseEntity<Map<String, String>> guardarTerreno(@RequestBody TerrenoEntity terreno) {
        Map<String, String> response = new HashMap<>();

        if (terreno.getIdFicha() == null) {
            response.put("estado", "error");
            response.put("mensaje", "ID de ficha requerido");
            return ResponseEntity.badRequest().body(response);
        }

        String usuario = SecurityContextHolder.getContext().getAuthentication().getName();
        Date fecha = new Date();

        terreno.setUsuRegistro(usuario);
        terreno.setFchRegistro(fecha);
        terreno.setUsuActualiza(null);
        terreno.setFchActualiza(null);

        terrenoRepository.save(terreno);

        response.put("estado", "ok");
        response.put("mensaje", "Terreno guardado exitosamente");
        return ResponseEntity.ok(response);
    }



    @GetMapping("/terrenos/{idFicha}")
public ResponseEntity<List<TerrenoDetalleDto>> obtenerTerrenosDetalle(@PathVariable Long idFicha) {
    List<TerrenoDetalleDto> terrenos = terrenoRepository.findByIdFichaOrderByIdTerrenoDesc(idFicha)
        .stream()
        .map(t -> new TerrenoDetalleDto(
            t.getIdTerreno(),
            t.getIdFicha(),
            t.getCodigo(),
            t.getCondicion(),
            t.getCondicionOtro(),
            t.getSaneamientoLegal(),
            t.getPropietario(),
             t.getPropietarioOtro(),
            t.getInscritoSunarp(),
            t.getTipoDocumento(),
            t.getTipoDocumentoOtro(),
            t.getCuentaPlano(),
            t.getUsoExclusivo(),
            t.getAreaTotal(),
            t.getAreaTechada(),
            t.getAreaDisponible(),
            t.getUsuRegistro(),
            t.getUsuActualiza(),
            t.getFchRegistro(),
            t.getFchActualiza()
        ))
        .toList();

    return ResponseEntity.ok(terrenos);
}


@DeleteMapping("/terreno/{idTerreno}")
public ResponseEntity<?> eliminarTerreno(
        @PathVariable Long idTerreno,
        @RequestParam Long idFicha) {

    Optional<TerrenoEntity> terrenoOpt = terrenoRepository.findByIdTerrenoAndIdFicha(idTerreno, idFicha);

    if (terrenoOpt.isPresent()) {
        terrenoRepository.delete(terrenoOpt.get());
        return ResponseEntity.noContent().build();
    } else {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body("Terreno no encontrado para la ficha especificada.");
    }
}


    ///////////////////////////////////////////////////////
//     @PostMapping("/guardarTerrenoE")
// public ResponseEntity<Map<String, String>> guardarTerrenoE(@RequestBody EdificaEntity1 edifica) {
//     Map<String, String> response = new HashMap<>();

//     System.out.println("📥 Se recibió edificación: " + edifica);

//     if (edifica.getIdFicha() == null) {
//         response.put("estado", "error");
//         response.put("mensaje", "ID de ficha requerido");
//         return ResponseEntity.badRequest().body(response);
//     }

//     String usuario = SecurityContextHolder.getContext().getAuthentication().getName();
//     Date fecha = new Date();

//     edifica.setUsuRegistro(usuario);
//     edifica.setFchRegistro(fecha);
//     edifica.setUsuActualiza(null);
//     edifica.setFchActualiza(null);

//     edificaRepository.save(edifica);

//     System.out.println("✅ Edificación guardada exitosamente");

//     response.put("estado", "ok");
//     response.put("mensaje", "Edificación guardada exitosamente");
//     return ResponseEntity.ok(response);
// }

//@PreAuthorize("hasRole('ROLE_ESPECIALISTA') or hasRole('ROLE_ADMINISTRADOR')")
@PostMapping("/guardarTerrenoE")
public ResponseEntity<Map<String, String>> guardarTerrenoE(@RequestBody EdificaDto dto) {
    Map<String, String> response = new HashMap<>();

    try {
        if (dto.getIdFicha() == null || dto.getIdTerreno() == null ||
            dto.getEdifica() == null || dto.getTerrenoCodigo() == null) {
            response.put("estado", "error");
            response.put("mensaje", "Faltan datos requeridos.");
            return ResponseEntity.badRequest().body(response);
        }

        // Obtener terreno
        Optional<TerrenoEntity> terrenoOpt = terrenoRepository.findById(dto.getIdTerreno());
        if (terrenoOpt.isEmpty()) {
            response.put("estado", "error");
            response.put("mensaje", "Terreno no encontrado.");
            return ResponseEntity.badRequest().body(response);
        }

        TerrenoEntity terreno = terrenoOpt.get();

        // Buscar si ya existe (por idFicha + terrenoCodigo + edifica)
        Optional<EdificaEntity1> existenteOpt = edificaRepository
            .findByIdFichaAndTerrenoCodigoAndEdifica(dto.getIdFicha(), dto.getTerrenoCodigo(), dto.getEdifica());

        EdificaEntity1 entidad = existenteOpt.orElse(new EdificaEntity1());

        // Mapear campos comunes
        entidad.setIdFicha(dto.getIdFicha());
        entidad.setTerreno(terreno);
        entidad.setTerrenoCodigo(terreno.getCodigo());
        entidad.setEdifica(dto.getEdifica());
        entidad.setAnio(dto.getAnio());
        entidad.setAreaTechada(dto.getAreaTechada());
        entidad.setNpisos(dto.getNpisos());
        entidad.setEstado(dto.getEstado());
        entidad.setP7(dto.getP7());
        entidad.setP8(dto.getP8());
        entidad.setP9(dto.getP9());
        entidad.setP10(dto.getP10());
        entidad.setP10_otros(dto.getP10_otros());
        entidad.setP11(dto.getP11());
        entidad.setP12(dto.getP12());
        entidad.setP13(dto.getP13());
        entidad.setP14(dto.getP14());
        entidad.setP15(dto.getP15());
        entidad.setP16(dto.getP16());
        entidad.setP17(dto.getP17());
        entidad.setP18(dto.getP18());
        entidad.setP19(dto.getP19());
        entidad.setP20(dto.getP20());
        entidad.setP21(dto.getP21());
        entidad.setP22(dto.getP22());
        entidad.setP23(dto.getP23());
        
        entidad.setP24(dto.getP24());
        entidad.setP25(dto.getP25());
        entidad.setP26(dto.getP26());
        entidad.setP27(dto.getP27());
        entidad.setP28(dto.getP28());
        entidad.setP29(dto.getP29());
        entidad.setP30(dto.getP30());
        entidad.setP31(dto.getP31());
        entidad.setP32(dto.getP32());
        entidad.setP33(dto.getP33());

        // Auditoría
        String usuario = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();

        if (existenteOpt.isPresent()) {
            entidad.setUsuActualiza(usuario);
            entidad.setFchActualiza(ahora);
            response.put("mensaje", "Edificación actualizada correctamente.");
        } else {
            entidad.setUsuRegistro(usuario);
            entidad.setFchRegistro(ahora);
            response.put("mensaje", "Edificación registrada correctamente.");
        }

        edificaRepository.save(entidad);

        response.put("estado", "ok");
        return ResponseEntity.ok(response);

    } catch (Exception ex) {
        ex.printStackTrace(); // Solo en desarrollo. En producción, log a archivo
        response.put("estado", "error");
        response.put("mensaje", "Error inesperado al guardar la edificación.");
        return ResponseEntity.internalServerError().body(response);
    }
}


@DeleteMapping("/eliminarTerrenoE/{idEdifica}")
public ResponseEntity<Map<String, String>> eliminarTerrenoE(@PathVariable Long idEdifica) {
    Map<String, String> resp = new HashMap<>();
    var opt = edificaRepository.findById(idEdifica);
    if (opt.isEmpty()) {
        resp.put("estado","error");
        resp.put("mensaje","Edificación no encontrada.");
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(resp);
    }
    edificaRepository.deleteById(idEdifica);
    resp.put("estado","ok");
    resp.put("mensaje","Edificación eliminada correctamente.");
    return ResponseEntity.ok(resp);
}

// @PostMapping("/guardarTerrenoE3")
// public ResponseEntity<Map<String, String>> guardarTerrenoE3(@RequestBody Edifica3Dto dto) {
//     Map<String, String> response = new HashMap<>();

//     if (dto.getIdFicha() == null || dto.getIdTerreno() == null || dto.getEdificaCodigo() == null) {
//         response.put("estado", "error");
//         response.put("mensaje", "Faltan datos requeridos");
//         return ResponseEntity.badRequest().body(response);
//     }

//     // Buscar terreno
//     Optional<TerrenoEntity> terrenoOpt = terrenoRepository.findById(dto.getIdTerreno());
//     if (terrenoOpt.isEmpty()) {
//         response.put("estado", "error");
//         response.put("mensaje", "Terreno no encontrado");
//         return ResponseEntity.badRequest().body(response);
//     }

//     TerrenoEntity terreno = terrenoOpt.get();

//     // Crear entidad
//     EdificaEntity3 entidad = new EdificaEntity3();
//     entidad.setIdFicha(dto.getIdFicha());
//     entidad.setTerrenoCodigo(terreno.getCodigo()); // Código real del terreno
//     entidad.setEdificaCodigo(dto.getEdificaCodigo());
//     entidad.setP10(dto.getP10());
//     entidad.setP11(dto.getP11());
//     entidad.setP12(dto.getP12());
//     entidad.setP13(dto.getP13());
//     entidad.setP14(dto.getP14());
//     entidad.setP15(dto.getP15());
//     entidad.setP16(dto.getP16());
//     entidad.setP17(dto.getP17());

//     String usuario = SecurityContextHolder.getContext().getAuthentication().getName();
//     Date fecha = new Date();
//     entidad.setUsuRegistro(usuario);
//     entidad.setFchRegistro(fecha);

//     edifica3Repository.save(entidad);

//     response.put("estado", "ok");
//     response.put("mensaje", "Edificación guardada correctamente");
//     return ResponseEntity.ok(response);
// }


   

        @GetMapping("/terrenosE/{idFicha}")
        public ResponseEntity<List<EdificaDto>> obtenerTerrenos(@PathVariable Long idFicha) {
            List<EdificaDto> terrenosE = edificaRepository
                .findByIdFichaOrderByIdEdificaDesc(idFicha)
                .stream()
                .map(EdificaDto::new)
                .toList();

            return ResponseEntity.ok(terrenosE);
        }
   


            @GetMapping("/terrenosE3/{idFicha}")
        public ResponseEntity<List<Edifica3Dto>> obtenerTerrenos3(@PathVariable Long idFicha) {
            List<Edifica3Dto> terrenosE3 = edifica3Repository
                .findByIdFichaOrderByIdEdificaDesc(idFicha)
                .stream()
                .map(Edifica3Dto::new)
                .toList();

            return ResponseEntity.ok(terrenosE3);
        }

 
 

// @GetMapping("/obtenerTerrenoE3")
// public ResponseEntity<List<Edifica3Dto>> obtenerTerrenos3(@RequestParam Long idFicha) {
//     List<Edifica3Dto> terrenosE3 = edifica3Repository.findByIdFichaOrderByIdEdifica3Desc(idFicha)
//         .stream()
//         .map(Edifica3Dto::new)
//         .toList();

//     return ResponseEntity.ok(terrenosE3);
// }


@GetMapping("/terrenosECod/{idFicha}")
public ResponseEntity<List<TerrenoDto>> obtenerTerrenosCodigos(@PathVariable Long idFicha) {
    List<TerrenoDto> terrenos = terrenoRepository
        .findByIdFichaOrderByIdTerrenoDesc(idFicha)
        .stream()
        .map(t -> new TerrenoDto(t.getIdTerreno(), t.getCodigo()))
        .toList();

    return ResponseEntity.ok(terrenos);
}
     


// @GetMapping("/edificaciones/{idFicha}")
// public ResponseEntity<List<EdificaDto>> listarEdificacionesPorFicha(@PathVariable Long idFicha) {
//     // Puedes filtrar por idFicha si tu entidad lo permite, o devolver todos los terrenos si no es necesario
//     List<EdificaEntity1> lista = edificaRepository.findByIdFichaOrderByIdEdificaDesc(idFicha); // ajusta si tienes la relación
//     List<EdificaDto> dtos = lista.stream().map(EdificaDto::new).toList();
//     return ResponseEntity.ok(dtos);
// }



@GetMapping("/existe-edificacion")
public ResponseEntity<Boolean> existeEdificacion(
        @RequestParam Long idFicha,
        @RequestParam String terrenoCodigo,
        @RequestParam String edifica) {
    
    boolean existe = edificaRepository.existsByIdFichaAndTerrenoCodigoAndEdifica(idFicha, terrenoCodigo, edifica);
    return ResponseEntity.ok(existe);
}

 

// @GetMapping("/existe-edificacion3")
// public ResponseEntity<List<Edifica3Dto>> existeEdificacion3(@RequestParam Long idFicha) {
//     List<EdificaEntity3> entidades = edificaRepository.existsByIdFichaAndTerrenoCodigoAndEdificaCodigo(idFicha, terrenoCodigo, edificaCodigo);
//     List<Edifica3Dto> dtos = entidades.stream().map(Edifica3Dto::new).toList();
//     return ResponseEntity.ok(dtos);
// }


@GetMapping("/existe-terreno")
public ResponseEntity<Boolean> existeTerreno(@RequestParam Long idFicha, @RequestParam String codigo) {
    boolean existe = terrenoRepository.existsByIdFichaAndCodigo(idFicha, codigo);
    return ResponseEntity.ok(existe);
}






/**
 * Endpoint para guardar o actualizar la información de Servicios Higiénicos (Tabla 2.9).
 * Utiliza el DTO ServiciosDto y sigue un patrón de "buscar y luego guardar".
 * @param dto El objeto con los datos de los servicios higiénicos desde el frontend.
 * @return Una respuesta con el estado y un mensaje de éxito o error.
 */
@PostMapping("/guardarServicio1")
public ResponseEntity<Map<String, String>> guardarServicio1(@RequestBody Servicios1Dto dto) {
    Map<String, String> response = new HashMap<>();

    try {
        // 1. Validación de datos mínimos requeridos
        if (dto.getIdFicha() == null || dto.getTerrenoCodigo() == null || dto.getEdifica() == null) {
            response.put("estado", "error");
            response.put("mensaje", "Faltan datos clave (Ficha, Terreno o Edificación).");
            return ResponseEntity.badRequest().body(response);
        }

        // 2. Búsqueda de la entidad existente para determinar si es CREACIÓN o ACTUALIZACIÓN
        Optional<ServiciosEntity1> existenteOpt = serviciosRepository
            .findByIdFichaAndTerrenoCodigoAndEdifica(dto.getIdFicha(), dto.getTerrenoCodigo(), dto.getEdifica());

        // Si existe, se usa. Si no, se crea una nueva instancia.
        ServiciosEntity1 entidad = existenteOpt.orElse(new ServiciosEntity1());

        // 3. Mapeo de campos desde el DTO a la Entidad
        entidad.setIdFicha(dto.getIdFicha());
        entidad.setIdTerreno(dto.getIdTerreno());
        entidad.setTerrenoCodigo(dto.getTerrenoCodigo());
        entidad.setEdifica(dto.getEdifica());
        entidad.setP1(dto.getP1());
        entidad.setP2(dto.getP2());
        entidad.setP3(dto.getP3());
        entidad.setP4(dto.getP4());
        entidad.setP5(dto.getP5());
        entidad.setP6(dto.getP6());
        entidad.setP7(dto.getP7());
        entidad.setP8(dto.getP8());
        entidad.setP9(dto.getP9());

        // 4. Lógica de Auditoría
        // Asumo que usas Spring Security. Si no, reemplaza por tu método de obtener usuario.
        String usuario = SecurityContextHolder.getContext().getAuthentication().getName();
        LocalDate ahora = LocalDate.now(); // Usamos LocalDate para coincidir con el tipo de la entidad

        if (existenteOpt.isPresent()) {
            // Es una actualización
            entidad.setUsuActualiza(usuario);
            entidad.setFchActualiza(ahora);
            response.put("mensaje", "Servicios Higiénicos actualizados correctamente.");
        } else {
            // Es un nuevo registro
            entidad.setUsuRegistro(usuario);
            entidad.setFchRegistro(ahora);
            response.put("mensaje", "Servicios Higiénicos registrados correctamente.");
        }

        // 5. Persistencia en la Base de Datos
        serviciosRepository.save(entidad);

        response.put("estado", "ok");
        return ResponseEntity.ok(response);

    } catch (Exception ex) {
        // En producción, esto debería ir a un sistema de logging como Log4j o SLF4J
        ex.printStackTrace(); 
        response.put("estado", "error");
        response.put("mensaje", "Error inesperado en el servidor al guardar los datos.");
        return ResponseEntity.internalServerError().body(response);
    }
}



   @GetMapping("/serviciosE/{idFicha}")
        public ResponseEntity<List<Servicios1Dto>> obtenerServicios(@PathVariable Long idFicha) {
            List<Servicios1Dto> serviciosE = serviciosRepository
                .findByIdFichaOrderById29Desc(idFicha)
                .stream()
                .map(Servicios1Dto::new)
                .toList();

            return ResponseEntity.ok(serviciosE);
        }
   


 

   /**
 * Elimina un registro de Servicios Higiénicos por su ID y el ID de la Ficha.
 * @param id29 El ID del registro de servicios a eliminar.
 * @param idFicha El ID de la ficha a la que pertenece, para seguridad y consistencia.
 * @return ResponseEntity con estado 204 (No Content) si es exitoso, o 404 (Not Found) si no se encuentra.
 */
@DeleteMapping("/servicio/{id29}")
public ResponseEntity<?> eliminarServicio(
        @PathVariable Long id29,
        @RequestParam Long idFicha) {

    // 1. Buscamos la ENTIDAD en la base de datos, no el DTO.
    // La variable debe ser del tipo correcto: Optional<ServiciosEntity1>
    Optional<ServiciosEntity1> servicioEntityOpt = serviciosRepository.findById29AndIdFicha(id29, idFicha);

    // 2. Verificamos si la entidad fue encontrada.
    if (servicioEntityOpt.isPresent()) {
        // Obtenemos la instancia de la Entidad desde el Optional.
        ServiciosEntity1 entidadParaEliminar = servicioEntityOpt.get();
        
        // 3. Pasamos la ENTIDAD al método delete.
        serviciosRepository.delete(entidadParaEliminar);
        
        // 4. Retornamos la respuesta estándar para un DELETE exitoso: 204 No Content.
        return ResponseEntity.noContent().build();
    } else {
        // Si no se encuentra, retornamos 404 Not Found con un mensaje claro.
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                             .body("No se encontró el registro de servicio con ID " + id29 + " para la ficha especificada.");
    }
    // Nota: El bloque try-catch que tenías en el POST es una buena adición aquí también
    // si quieres capturar errores inesperados durante la eliminación.
}
////////////////
/// 
/// 
/// 

 @GetMapping("/{idFicha}/edificaciones")
    public ResponseEntity<List<EdificaEntity1>> getEdificacionesPorFicha(@PathVariable Long idFicha) { // ✅ CORRECCIÓN: Se usa el nombre correcto de la entidad
        List<EdificaEntity1> edificaciones = edificaRepository.findByIdFicha(idFicha); // ✅ CORRECCIÓN: Se usa el nombre correcto de la entidad
        return ResponseEntity.ok(edificaciones);
    }

}
