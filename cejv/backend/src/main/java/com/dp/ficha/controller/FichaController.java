package com.dp.ficha.controller;

import java.net.MalformedURLException;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.dp.ficha.config.JwtUtil;
import com.dp.ficha.dto.Ficha1Dto;
import com.dp.ficha.dto.FichaCompletaDTO;
import com.dp.ficha.dto.JuvenilesPersonalS3Dto;
import com.dp.ficha.dto.ResponseMessage;
import com.dp.ficha.dto.ResumenFichaPorRegionDTO;
import com.dp.ficha.entity.Ficha10Entity;
import com.dp.ficha.entity.Ficha11Entity;
import com.dp.ficha.entity.Ficha1Entity;
import com.dp.ficha.entity.Ficha2Entity;
import com.dp.ficha.entity.Ficha3Entity;
import com.dp.ficha.entity.Ficha4Entity;
import com.dp.ficha.entity.Ficha5Entity;
import com.dp.ficha.entity.Ficha6Entity;
import com.dp.ficha.entity.Ficha7Entity;
import com.dp.ficha.entity.Ficha8Entity;
import com.dp.ficha.entity.Ficha9Entity;
import com.dp.ficha.entity.FichaArchivoEntity;
import com.dp.ficha.entity.FichaEntity;
import com.dp.ficha.entity.FichaPadronEntity;
import com.dp.ficha.entity.JuvenilesPersonalS3;
import com.dp.ficha.entity.TdependenciasEntity;
import com.dp.ficha.entity.UsuarioEntity;
import com.dp.ficha.repository.Ficha10Repository;
import com.dp.ficha.repository.Ficha11Repository;
import com.dp.ficha.repository.Ficha1Repository;
import com.dp.ficha.repository.Ficha2Repository;
import com.dp.ficha.repository.Ficha3Repository;
import com.dp.ficha.repository.Ficha4Repository;
import com.dp.ficha.repository.Ficha5Repository;
import com.dp.ficha.repository.Ficha6Repository;
import com.dp.ficha.repository.Ficha7Repository;
import com.dp.ficha.repository.Ficha8Repository;
import com.dp.ficha.repository.Ficha9Repository;
import com.dp.ficha.repository.FichaArchivoRepository;
import com.dp.ficha.repository.FichaPadronRepository;
import com.dp.ficha.repository.FichaRepository;
import com.dp.ficha.repository.JuvenilesPersonalS3Repository;
import com.dp.ficha.repository.UsuarioRepository;
import com.dp.ficha.service.ArchivoAdjuntoService;
import com.dp.ficha.service.Ficha1Service;
import com.dp.ficha.service.FichaService;
import com.dp.ficha.service.ReporteService;
import com.dp.ficha.service.VariableSistemaLocalService;
import com.dp.ficha.service.VariableSistemaService;
import com.fasterxml.jackson.databind.ObjectMapper;



@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/ficha")
public class FichaController {

    @Autowired
    VariableSistemaLocalService variableSistemaLocalService;

    @Autowired
    VariableSistemaService variableSistemaService;

    

    @Autowired
    private FichaRepository fichaRepository;

    @Autowired
    private Ficha1Repository ficha1Repository;

    @Autowired
    private Ficha2Repository ficha2Repository;

    @Autowired
    private Ficha3Repository ficha3Repository;

    @Autowired
    private Ficha4Repository ficha4Repository;

    @Autowired
    private Ficha5Repository ficha5Repository;

    @Autowired
    private Ficha6Repository ficha6Repository;

    @Autowired
    private Ficha7Repository ficha7Repository;

    @Autowired
    private Ficha8Repository ficha8Repository;

    @Autowired
    private Ficha9Repository ficha9Repository;

    @Autowired
    private Ficha10Repository ficha10Repository;

    @Autowired
    private Ficha11Repository ficha11Repository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private FichaPadronRepository fichaPadronRepository;

    @Autowired
    private FichaArchivoRepository archivoRepository;
    
    @Autowired
    private JuvenilesPersonalS3Repository juvenilesPersonalS3Repository;
   
    @Autowired
    private FichaService fichaService;

    @Autowired
    private Ficha1Service ficha1Service;

    @Autowired
    private ReporteService reporteService;

    @Autowired
    private ArchivoAdjuntoService archivoService;




    @Autowired
    private JwtUtil jwtUtil;


      // Método para listar todas las fichas
    //   @GetMapping("/listarFichas")
    //   public ResponseEntity<List<FichaEntity>> listarFichas() {
    //       List<FichaEntity> fichas = fichaRepository.findAll();
    //       return ResponseEntity.ok(fichas);
    //   }
    @GetMapping("/listarFichas")
public ResponseEntity<List<FichaEntity>> listarFichas() {
    String username = SecurityContextHolder.getContext().getAuthentication().getName();

    List<String> roles = SecurityContextHolder.getContext().getAuthentication()
        .getAuthorities()
        .stream()
        .map(auth -> auth.getAuthority()) // "ROLE_COMISIONADO", etc
        .toList();

    List<FichaEntity> fichas;

    if (roles.contains("ROLE_COMISIONADO")) {
        // ✅ Solo ve sus propias fichas
        fichas = fichaRepository.findByUsuRegistro(username);
    } else {
        // ✅ Otros ven todo
        fichas = fichaRepository.findAllByOrderByIdFichaDesc();
    }

    return ResponseEntity.ok(fichas);
}


      
      @GetMapping("/existeEntidad")
      public ResponseEntity<Boolean> existeEntidad(@RequestParam String nomEntidad) {
          boolean existe = fichaRepository.existsByNomEntidadIgnoreCase(nomEntidad.trim());
          return ResponseEntity.ok(existe);
      }

    @GetMapping("/padron")
    public ResponseEntity<List<FichaPadronEntity>> listarPadron() {
    List<FichaPadronEntity> lista = fichaPadronRepository.findAll();
    return ResponseEntity.ok(lista);
    }

     
      @GetMapping("/datosEntrevistador")
public ResponseEntity<Map<String, String>> obtenerDatosEntrevistador(@RequestHeader("Authorization") String token) {
    try {
        // Validar que el token no sea nulo o vacío
        if (token == null || token.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "El token de autorización es requerido."));
        }

        // Extraer el nombre de usuario desde el token
        String username = jwtUtil.getUsernameFromToken(token.replace("Bearer ", ""));

        // Buscar el usuario en la base de datos
        Optional<UsuarioEntity> usuarioOpt = usuarioRepository.findById(username);

        // Verificar si el usuario existe
        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("error", "Usuario no encontrado."));
        }

        // Obtener el usuario y su dependencia
        UsuarioEntity usuario = usuarioOpt.get();
        TdependenciasEntity dependencia = usuario.getDependencia();

        // Crear el mapa de datos a devolver
        Map<String, String> datos = new HashMap<>();
        datos.put("txt_comisionado", usuario.getNombre()); // O el campo correspondiente
        datos.put("txt_desc_depe_tde", dependencia != null ? dependencia.getDesc_depe_tde() : "Sin dependencia");

        // Devolver los datos
        return ResponseEntity.ok(datos);

    } catch (Exception e) {
        // Manejar errores inesperados
        return ResponseEntity.status(500).body(Map.of("error", "Error al procesar la solicitud: " + e.getMessage()));
    }
}

 
//     @PostMapping("/guardarFicha")
// public ResponseEntity<FichaEntity> guardarFicha(@RequestBody FichaEntity ficha) {
//     String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
//     Date ahora = new Date();

//     FichaEntity fichaParaGuardar;

//     if (ficha.getIdFicha() == null) {
//         // NUEVO registro
//         ficha.setFchRegistro(ahora);
//         ficha.setUsuRegistro(usuarioActual);
//         fichaParaGuardar = ficha;
//         System.out.println("Registrando nueva ficha por: " + usuarioActual);
//     } else {
//         // ACTUALIZACIÓN: se recupera primero el registro anterior
//         fichaParaGuardar = fichaRepository.findById(ficha.getIdFicha()).orElseThrow();
//         fichaParaGuardar.setFchActualiza(ahora);
//         fichaParaGuardar.setUsuActualiza(usuarioActual);
//     }

//     FichaEntity guardada = fichaRepository.save(fichaParaGuardar);
//     FichaEntity actualizada = fichaRepository.findById(guardada.getIdFicha()).orElse(guardada);
//     return ResponseEntity.ok(actualizada);
// }
    



@PostMapping("/guardarFicha")
public ResponseEntity<FichaEntity> guardarFicha(@RequestBody FichaEntity ficha) {
    String usuario_usu = "";
    String codi_depe_tde = "";
    if (ficha.getIdFicha() != null) {
        return ResponseEntity.badRequest().body(null); // O lanzar una excepción controlada
    }

    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();


            usuario_usu = variableSistemaService.userID().trim().toUpperCase();
          //  fecha_hora = variableSistemaLocalService.getFecha_hora_sistema();
            codi_depe_tde = variableSistemaLocalService.dependenciaFisicaPersonal(usuario_usu.trim());
            


    ficha.setFchRegistro(ahora);
    ficha.setUsuRegistro(usuarioActual);
    ficha.setFchActualiza(null);
    ficha.setUsuActualiza(null);

    FichaEntity guardada = fichaRepository.save(ficha);
    return ResponseEntity.ok(guardada);
}

//4040644419

   @PutMapping("/actualizarFicha/{idFicha}")
public ResponseEntity<?> actualizarFicha(@PathVariable Long idFicha, @RequestBody FichaEntity ficha) {
    Optional<FichaEntity> existenteOpt = fichaRepository.findById(idFicha);

    if (existenteOpt.isEmpty()) {
        return ResponseEntity.notFound().build();
    }

    try {
        FichaEntity existente = existenteOpt.get();
        String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();

        // Preservar datos originales
        ficha.setFchRegistro(existente.getFchRegistro());
        ficha.setUsuRegistro(existente.getUsuRegistro());

        // Setear ID y campos de auditoría
        ficha.setIdFicha(idFicha);
        ficha.setFchActualiza(ahora);
        ficha.setUsuActualiza(usuarioActual);

        FichaEntity actualizado = fichaRepository.save(ficha);
        return ResponseEntity.ok(actualizado);

    } catch (Exception e) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(Map.of("mensaje", "Error al actualizar ficha: " + e.getMessage(), "estado", "error"));
    }
}








// @PostMapping("/guardarFichaSeccion1")
// public ResponseEntity<Map<String, String>> guardarFichaSeccion1(@RequestBody Ficha1Entity ficha1) {
//     try {
//         Long idFicha = ficha1.getIdFicha(); // viene del padre

//         if (idFicha == null) {
//             return ResponseEntity.badRequest().body(Map.of(
//                 "mensaje", "Error: ID de Ficha no puede ser nulo",
//                 "estado", "error"
//             ));
//         }

//         // Seteamos ambos IDs
//         ficha1.setIdFichas1(idFicha);
//         ficha1.setIdFicha(idFicha); // opcional, si sigues manteniéndolo en la entidad

//         String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
//         Date ahora = new Date();

//         Optional<Ficha1Entity> existente = ficha1Repository.findById(ficha1.getIdFichas1());

//         Map<String, String> response = new HashMap<>();

//         if (existente.isPresent()) {
//             Ficha1Entity fichaExistente = existente.get();

//             // Copiar propiedades excepto las que no deben sobrescribirse
//             BeanUtils.copyProperties(ficha1, fichaExistente, "idFichas1", "fchRegistro", "usuRegistro");

//             fichaExistente.setFchActualiza(ahora);
//             fichaExistente.setUsuActualiza(usuarioActual);

//             ficha1Repository.save(fichaExistente);

//             response.put("mensaje", "Sección 1 actualizada correctamente");
//             response.put("estado", "actualizado");

//         } else {
//             ficha1.setFchRegistro(ahora);
//             ficha1.setUsuRegistro(usuarioActual);
//             ficha1.setFchActualiza(null);
//             ficha1.setUsuActualiza(null);

//             ficha1Repository.save(ficha1);

//             response.put("mensaje", "Sección 1 guardada correctamente");
//             response.put("estado", "creado");
//         }

//         return ResponseEntity.ok(response);

//     } catch (Exception e) {
//         return ResponseEntity.status(500).body(Map.of(
//             "mensaje", "Error interno del servidor: " + e.getMessage(),
//             "estado", "error"
//         ));
//     }
// }


@PostMapping("/guardarFichaSeccion1")
public ResponseEntity<Map<String, String>> guardarFichaSeccion1(@RequestBody Ficha1Entity ficha1) {
    try {
        Long idFicha = ficha1.getIdFicha(); // viene del padre

        if (idFicha == null) {
            return ResponseEntity.badRequest().body(Map.of(
                "mensaje", "Error: ID de Ficha no puede ser nulo",
                "estado", "error"
            ));
        }

        // Seteamos ambos IDs
        ficha1.setIdFichas1(idFicha); // PK
        ficha1.setIdFicha(idFicha);  // FK, redundante pero útil si está en la entidad

        String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();

        // CAMBIO CLAVE: usar findByIdFicha en lugar de findById
        Ficha1Entity existente = ficha1Repository.findByIdFicha(idFicha);

        Map<String, String> response = new HashMap<>();

        if (existente != null) {
            BeanUtils.copyProperties(ficha1, existente, "idFichas1", "fchRegistro", "usuRegistro");

            existente.setFchActualiza(ahora);
            existente.setUsuActualiza(usuarioActual);

            ficha1Repository.save(existente);

            response.put("mensaje", "Sección 1 actualizada correctamente");
            response.put("estado", "actualizado");

        } else {
            ficha1.setFchRegistro(ahora);
            ficha1.setUsuRegistro(usuarioActual);
            ficha1.setFchActualiza(null);
            ficha1.setUsuActualiza(null);

            ficha1Repository.save(ficha1);

            response.put("mensaje", "Sección 1 guardada correctamente");
            response.put("estado", "creado");
        }

        return ResponseEntity.ok(response);

    } catch (Exception e) {
        return ResponseEntity.status(500).body(Map.of(
            "mensaje", "Error interno del servidor: " + e.getMessage(),
            "estado", "error"
        ));
    }
}




@PostMapping("/guardarFichaSeccion2")
public ResponseEntity<Map<String, String>> guardarFichaSeccion2(@RequestBody Map<String, Object> payload) {
    
    // DEPURACIÓN 1: Ver el payload crudo que llega desde Angular.
    // Esto es crucial para encontrar el campo que es un objeto en lugar de un String.
    logger.info("BACKEND (S2): Payload crudo recibido -> {}", payload.toString());

    try {
        // MEJORA: Usamos ObjectMapper para convertir el Map a nuestra entidad de forma segura.
        // Si la deserialización falla aquí, el bloque catch nos dará el error exacto.
        final ObjectMapper mapper = new ObjectMapper();
        final Ficha2Entity ficha2 = mapper.convertValue(payload, Ficha2Entity.class);

        Long idFicha = ficha2.getIdFicha();

        if (idFicha == null) {
            logger.error("BACKEND (S2): ERROR - El idFicha es nulo. Abortando.");
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Error: El ID de la Ficha no puede ser nulo.", "estado", "error"));
        }

        ficha2.setIdFichas2(idFicha);

        String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();
        Optional<Ficha2Entity> existente = ficha2Repository.findById(ficha2.getIdFichas2());
        Map<String, String> response = new HashMap<>();

        if (existente.isPresent()) {
            Ficha2Entity fichaExistente = existente.get();
            ficha2.setUsuRegistro(fichaExistente.getUsuRegistro());
            ficha2.setFchRegistro(fichaExistente.getFchRegistro());
            ficha2.setUsuActualiza(usuarioActual);
            ficha2.setFchActualiza(ahora);
            response.put("mensaje", "Sección 2 actualizada correctamente");
            response.put("estado", "actualizado");
        } else {
            ficha2.setUsuRegistro(usuarioActual);
            ficha2.setFchRegistro(ahora);
            response.put("mensaje", "Sección 2 guardada correctamente");
            response.put("estado", "creado");
        }
        
        logger.info("BACKEND (S2): OBJETO FINAL ANTES DE 'SAVE' -> {}", ficha2.toString());
        
        ficha2Repository.save(ficha2);
        ficha2Repository.flush();
        
        logger.info("BACKEND (S2): Guardado exitoso para Ficha ID {}.", idFicha);
        return ResponseEntity.ok(response);

    } catch (Exception e) {
        logger.error("BACKEND (S2): EXCEPCIÓN al procesar el guardado: ", e);
        return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(Map.of("mensaje", "Error interno al procesar la Sección 2: " + e.getMessage(), "estado", "error"));
    }
}


@PostMapping("/guardarFichaSeccion3")
public ResponseEntity<Map<String, String>> guardarFichaSeccion3(@RequestBody Ficha3Entity ficha3) {
    try {
        Long idFicha = ficha3.getIdFicha();
        if (idFicha == null) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
        }

      
        ficha3.setIdFichas3(idFicha);
        ficha3.setIdFicha(idFicha); 

        String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();

      
        Optional<Ficha3Entity> existente = ficha3Repository.findById(ficha3.getIdFichas3());

        Map<String, String> response = new HashMap<>();

        if (existente.isPresent()) {
            Ficha3Entity fichaExistente = existente.get();

          
            BeanUtils.copyProperties(ficha3, fichaExistente, "idFichas3", "fchRegistro", "usuRegistro");

            fichaExistente.setFchActualiza(ahora);
            fichaExistente.setUsuActualiza(usuarioActual);

            ficha3Repository.save(fichaExistente);

            response.put("mensaje", "Sección 3 actualizada correctamente");
            response.put("estado", "actualizado");
        } else {
            ficha3.setFchRegistro(ahora);
            ficha3.setUsuRegistro(usuarioActual);
            ficha3.setFchActualiza(null);
            ficha3.setUsuActualiza(null);

            ficha3Repository.save(ficha3);

            response.put("mensaje", "Sección 3 guardada correctamente");
            response.put("estado", "creado");
        }

        return ResponseEntity.ok(response);

    } catch (Exception e) {
        return ResponseEntity
            .status(500)
            .body(Map.of("mensaje", "Error interno del servidor: " + e.getMessage(), "estado", "error"));
    }
}


private static final Logger logger = LoggerFactory.getLogger(FichaController.class);

@PostMapping("/guardarFichaSeccion4")
public ResponseEntity<Map<String, String>> guardarFichaSeccion4(@RequestBody Ficha4Entity ficha4) {
    
    // DEPURACIÓN 1: Muestra el objeto COMPLETO tal como llega desde Angular.
    // Si tu entidad Ficha4Entity tiene un método toString() bien definido, verás todos los campos.
    logger.info("BACKEND: DATOS COMPLETOS RECIBIDOS DESDE ANGULAR -> {}", ficha4.toString());

    try {
        Long idFicha = ficha4.getIdFicha();

        // Validación de entrada
        if (idFicha == null) {
            logger.error("BACKEND: ERROR - El idFicha es nulo. Abortando la operación.");
            return ResponseEntity
                .badRequest()
                .body(Map.of(
                    "mensaje", "Error: El ID de la Ficha no puede ser nulo.",
                    "estado", "error"
                ));
        }

        // Lógica de negocio y auditoría
        ficha4.setIdFichas4(idFicha);
        String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();
        Optional<Ficha4Entity> existente = ficha4Repository.findById(ficha4.getIdFichas4());
        Map<String, String> response = new HashMap<>();

        if (existente.isPresent()) {
            Ficha4Entity fichaExistente = existente.get();
            ficha4.setUsuRegistro(fichaExistente.getUsuRegistro());
            ficha4.setFchRegistro(fichaExistente.getFchRegistro());
            ficha4.setUsuActualiza(usuarioActual);
            ficha4.setFchActualiza(ahora);
            response.put("mensaje", "Sección 4 actualizada correctamente");
            response.put("estado", "actualizado");
        } else {
            ficha4.setUsuRegistro(usuarioActual);
            ficha4.setFchRegistro(ahora);
            ficha4.setUsuActualiza(null);
            ficha4.setFchActualiza(null);
            response.put("mensaje", "Sección 4 guardada correctamente");
            response.put("estado", "creado");
        }
        
        // DEPURACIÓN 2: Muestra el objeto FINAL justo antes de enviarlo a la base de datos.
        // Aquí verás los campos de auditoría ya establecidos. Compara este log con el primero.
        logger.info("BACKEND: OBJETO FINAL ANTES DE 'SAVE' -> {}", ficha4.toString());

        // Persistencia en la base de datos
        ficha4Repository.save(ficha4);
        
        // Se añade flush() para forzar la escritura en la BD
        ficha4Repository.flush();
        
        logger.info("BACKEND: Guardado de Sección 4 para Ficha ID {} fue exitoso.", idFicha);

        return ResponseEntity.ok(response);

    // Se añade un bloque catch específico para errores de base de datos
    } catch (DataAccessException e) {
        // La causa raíz suele tener el mensaje específico de la base de datos (ej. ORA-01400: cannot insert NULL...).
        String causaRaiz = e.getMostSpecificCause().getMessage();
        logger.error("BACKEND: EXCEPCIÓN DE BASE DE DATOS al guardar Sección 4 para Ficha ID {}: {}", ficha4.getIdFicha(), causaRaiz, e);
        
        return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(Map.of(
                "mensaje", "Error de base de datos: " + causaRaiz,
                "estado", "error"
            ));
    } catch (Exception e) {
        // Este bloque atrapa cualquier otro error inesperado.
        logger.error("BACKEND: EXCEPCIÓN GENERAL al guardar Sección 4 para Ficha ID {}: ", ficha4.getIdFicha(), e);
        return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(Map.of(
                "mensaje", "Error interno del servidor: " + e.getMessage(),
                "estado", "error"
            ));
    }
}


// @PostMapping("/guardarProductoSinRotuladoIndividual")
// public ResponseEntity<?> guardarProductoIndividual(@RequestBody ProductosSinRotuladoEntity producto) {
//     if (producto.getIdFicha() == null) {
//         return ResponseEntity.badRequest().body("ID de ficha requerido");
//     }

//     // 🟢 Si viene con ID, actualizar
//     if (producto.getId() != null) {
//         Optional<ProductosSinRotuladoEntity> existente = productosSinRotuladoRepository.findById(producto.getId());
//         if (existente.isPresent()) {
//             ProductosSinRotuladoEntity actualizado = existente.get();
//             actualizado.setTipo(producto.getTipo());
//             actualizado.setCantidad(producto.getCantidad());
//             return ResponseEntity.ok(productosSinRotuladoRepository.save(actualizado));
//         }
//     }

//     // 🔵 Si no tiene ID, crear nuevo
//     ProductosSinRotuladoEntity nuevo = productosSinRotuladoRepository.save(producto);
//     return ResponseEntity.ok(nuevo);
// }

// @DeleteMapping("/eliminarProductoSinRotulado/{id}")
// public ResponseEntity<?> eliminarProducto(@PathVariable Long id) {
//     if (!productosSinRotuladoRepository.existsById(id)) {
//         return ResponseEntity.notFound().build();
//     }

//     productosSinRotuladoRepository.deleteById(id);
//     return ResponseEntity.ok().body(Map.of("mensaje", "Producto eliminado correctamente"));
// }

// @GetMapping("/obtenerProductosSinRotulado/{idFicha}")
// public ResponseEntity<List<ProductosSinRotuladoEntity>> obtenerProductosPorFicha(@PathVariable Long idFicha) {
//     List<ProductosSinRotuladoEntity> productos = productosSinRotuladoRepository.findByIdFicha(idFicha);
//     return ResponseEntity.ok(productos);
// }

///////////////////////////////////////////////

// @PostMapping("/guardarProductoVencidoIndividual")
// public ResponseEntity<?> guardarProductoIndividualV(@RequestBody ProductosVencidosEntity producto) {
//     if (producto.getIdFicha() == null) {
//         return ResponseEntity.badRequest().body("ID de ficha requerido");
//     }

//     // 🟢 Si viene con ID, actualizar
//     if (producto.getId() != null) {
//         Optional<ProductosVencidosEntity> existente = productosVencidosRepository.findById(producto.getId());
//         if (existente.isPresent()) {
//             ProductosVencidosEntity actualizado = existente.get();
//             actualizado.setTipo(producto.getTipo());
//             actualizado.setCantidad(producto.getCantidad());
//             return ResponseEntity.ok(productosVencidosRepository.save(actualizado));
//         }
//     }

//     // 🔵 Si no tiene ID, crear nuevo
//     ProductosVencidosEntity nuevo = productosVencidosRepository.save(producto);
//     return ResponseEntity.ok(nuevo);
// }

// @DeleteMapping("/eliminarProductoVencido/{id}")
// public ResponseEntity<?> eliminarProductoV(@PathVariable Long id) {
//     if (!productosVencidosRepository.existsById(id)) {
//         return ResponseEntity.notFound().build();
//     }

//     productosVencidosRepository.deleteById(id);
//     return ResponseEntity.ok().body(Map.of("mensaje", "Producto eliminado correctamente"));
// }


// @GetMapping("/obtenerProductosVencidos/{idFicha}")
// public ResponseEntity<List<ProductosVencidosEntity>> obtenerProductosVencidosPorFicha(@PathVariable Long idFicha) {
//     List<ProductosVencidosEntity> productos = productosVencidosRepository.findByIdFicha(idFicha);
//     return ResponseEntity.ok(productos);
// }
/// //////////////////////////////////////////////////



@PostMapping("/guardarFichaSeccion5")
public ResponseEntity<Map<String, String>> guardarFichaSeccion5(@RequestBody Ficha5Entity ficha5) {
    Long idFicha = ficha5.getIdFicha();

    if (idFicha == null) {
        return ResponseEntity
            .badRequest()
            .body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
    }

    ficha5.setIdFichas5(idFicha); 

    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();


    Optional<Ficha5Entity> existente = ficha5Repository.findById(ficha5.getIdFichas5());

    Map<String, String> response = new HashMap<>();
   

    if (existente.isPresent()) {
    Ficha5Entity fichaExistente = existente.get();
    ficha5.setIdFichas5(fichaExistente.getIdFichas5());
    ficha5.setFchRegistro(fichaExistente.getFchRegistro());
    ficha5.setUsuRegistro(fichaExistente.getUsuRegistro());
    ficha5.setFchActualiza(ahora);
    ficha5.setUsuActualiza(usuarioActual);

    response.put("mensaje", "Sección 5 actualizada correctamente");
    response.put("estado", "actualizado");
    } else {
        ficha5.setFchRegistro(ahora);
        ficha5.setUsuRegistro(usuarioActual);
        ficha5.setFchActualiza(null);
        ficha5.setUsuActualiza(null);

        response.put("mensaje", "Sección 5 guardada correctamente");
        response.put("estado", "creado");
    }

    ficha5Repository.save(ficha5);
    return ResponseEntity.ok(response);
}





@PutMapping("/marcarcompleta/{id}")
public ResponseEntity<?> marcarFichaComoCompleta(@PathVariable Long id) {
    Optional<FichaEntity> fichaOpt = fichaRepository.findById(id);
    if (fichaOpt.isPresent()) {
        FichaEntity ficha = fichaOpt.get();
        ficha.setEstado("C");
        //ficha.setFchActualiza(LocalDate.now()); // opcional
        ficha.setFchActualiza(java.sql.Date.valueOf(LocalDate.now()));
        fichaRepository.save(ficha);
        return ResponseEntity.ok().build();
    } else {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Ficha no encontrada");
    }
}


@PostMapping("/guardarFichaSeccion6")
public ResponseEntity<Map<String, String>> guardarFichaSeccion6(@RequestBody Ficha6Entity ficha6) {
    Long idFicha = ficha6.getIdFicha();

    if (idFicha == null) {
        return ResponseEntity
            .badRequest()
            .body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
    }

    ficha6.setIdFichas6(idFicha);
    
    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();

    //Optional<Ficha6Entity> existente = ficha6Repository.findById(idFicha);
    Optional<Ficha6Entity> existente = ficha6Repository.findById(ficha6.getIdFichas6());

    Map<String, String> response = new HashMap<>();
    if (existente.isPresent()) {
    Ficha6Entity fichaExistente = existente.get();
    ficha6.setIdFichas6(fichaExistente.getIdFichas6());
    ficha6.setFchRegistro(fichaExistente.getFchRegistro());
    ficha6.setUsuRegistro(fichaExistente.getUsuRegistro());
    ficha6.setFchActualiza(ahora);
    ficha6.setUsuActualiza(usuarioActual);

    response.put("mensaje", "Sección 6 actualizada correctamente");
    response.put("estado", "actualizado");
        } else {
            ficha6.setFchRegistro(ahora);
            ficha6.setUsuRegistro(usuarioActual);
            ficha6.setFchActualiza(null);
            ficha6.setUsuActualiza(null);

            response.put("mensaje", "Sección 6 guardada correctamente");
            response.put("estado", "creado");
        }
    ficha6Repository.save(ficha6);
    return ResponseEntity.ok(response);
}


@PostMapping("/guardarFichaSeccion7")
public ResponseEntity<Map<String, String>> guardarFichaSeccion7(@RequestBody Ficha7Entity ficha7) {
    Long idFicha = ficha7.getIdFicha();

    if (idFicha == null) {
        return ResponseEntity
            .badRequest()
            .body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
    }

    ficha7.setIdFichas7(idFicha);
    
    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();
   // Optional<Ficha7Entity> existente = ficha7Repository.findById(idFicha);
    Optional<Ficha7Entity> existente = ficha7Repository.findById(ficha7.getIdFichas7());
   // Optional<Ficha7Entity> existente = ficha7Repository.findByIdFicha(idFicha);

    Map<String, String> response = new HashMap<>();
    if (existente.isPresent()) {
    Ficha7Entity fichaExistente = existente.get();
    ficha7.setIdFichas7(fichaExistente.getIdFichas7());
    ficha7.setFchRegistro(fichaExistente.getFchRegistro());
    ficha7.setUsuRegistro(fichaExistente.getUsuRegistro());
    ficha7.setFchActualiza(ahora);
    ficha7.setUsuActualiza(usuarioActual);

    response.put("mensaje", "Sección 7 actualizada correctamente");
    response.put("estado", "actualizado");
} else {
    ficha7.setFchRegistro(ahora);
    ficha7.setUsuRegistro(usuarioActual);
    ficha7.setFchActualiza(null);
    ficha7.setUsuActualiza(null);

    response.put("mensaje", "Sección 7 guardada correctamente");
    response.put("estado", "creado");
}
    ficha7Repository.save(ficha7);
    return ResponseEntity.ok(response);
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
@PostMapping("/guardarFichaSeccion8")
public ResponseEntity<Map<String, String>> guardarFichaSeccion8(@RequestBody Ficha8Entity ficha8) {
    try {
        Long idFicha = ficha8.getIdFicha();

        if (idFicha == null) {
            return ResponseEntity
                .badRequest()
                .body(Map.of(
                    "mensaje", "Error: ID de Ficha no puede ser nulo",
                    "estado", "error"
                ));
        }

        ficha8.setIdFichas8(idFicha);

        String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
        Date ahora = new Date();

        //Optional<Ficha8Entity> existente = ficha8Repository.findById(idFicha);
        Optional<Ficha8Entity> existente = ficha8Repository.findById(ficha8.getIdFichas8());

        Map<String, String> response = new HashMap<>();

         if (existente.isPresent()) {
            Ficha8Entity fichaExistente = existente.get();
            ficha8.setIdFichas8(fichaExistente.getIdFichas8()); // 👈 importante
            ficha8.setFchRegistro(fichaExistente.getFchRegistro());
            ficha8.setUsuRegistro(fichaExistente.getUsuRegistro());
            ficha8.setFchActualiza(ahora);
            ficha8.setUsuActualiza(usuarioActual);

            response.put("mensaje", "Sección 8 actualizada correctamente");
            response.put("estado", "actualizado");
        } else {
            ficha8.setFchRegistro(ahora);
            ficha8.setUsuRegistro(usuarioActual);
            ficha8.setFchActualiza(null);
            ficha8.setUsuActualiza(null);

            response.put("mensaje", "Sección 8 guardada correctamente");
            response.put("estado", "creado");
        }

        ficha8Repository.save(ficha8);
        return ResponseEntity.ok(response);

    } catch (Exception e) {
        return ResponseEntity
            .status(500)
            .body(Map.of(
                "mensaje", "Error interno del servidor: " + e.getMessage(),
                "estado", "error"
            ));
    }
}



@GetMapping("/obtenerFichaSeccion8/{idFicha}")
public ResponseEntity<?> obtenerFichaSeccion8(@PathVariable Long idFicha) {
    Optional<Ficha8Entity> ficha8Opt = ficha8Repository.findByIdFicha(idFicha);

    if (ficha8Opt.isPresent()) {
        // Si encontramos los datos, los devolvemos.
        return ResponseEntity.ok(ficha8Opt.get());
    } else {
        // Si no, podemos devolver un objeto vacío o un 404.
        // Devolver un objeto vacío con el idFicha es amigable para el frontend.
        Ficha8Entity fichaVacia = new Ficha8Entity();
        fichaVacia.setIdFicha(idFicha);
        return ResponseEntity.ok(fichaVacia);
    }
}

//////////////////////////////////////////////////////////////////////////////////////////////////
@PostMapping("/guardarFichaSeccion9")
public ResponseEntity<Map<String, String>> guardarFichaSeccion9(@RequestBody Ficha9Entity ficha9) {
    Long idFicha = ficha9.getIdFicha();

    if (idFicha == null) {
        return ResponseEntity.badRequest()
            .body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
    }

    ficha9.setIdFichas9(idFicha);
    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();

    Optional<Ficha9Entity> existente = ficha9Repository.findById(ficha9.getIdFichas9());
    Map<String, String> response = new HashMap<>();

    if (existente.isPresent()) {
        Ficha9Entity fichaExistente = existente.get();
        ficha9.setFchRegistro(fichaExistente.getFchRegistro());
        ficha9.setUsuRegistro(fichaExistente.getUsuRegistro());
        ficha9.setFchActualiza(ahora);
        ficha9.setUsuActualiza(usuarioActual);

        response.put("mensaje", "Sección 9 actualizada correctamente");
        response.put("estado", "actualizado");
    } else {
        ficha9.setFchRegistro(ahora);
        ficha9.setUsuRegistro(usuarioActual);
        ficha9.setFchActualiza(null);
        ficha9.setUsuActualiza(null);

        response.put("mensaje", "Sección 9 guardada correctamente");
        response.put("estado", "creado");
    }

    ficha9Repository.save(ficha9);
    return ResponseEntity.ok(response);
}


@GetMapping("/obtenerFichaSeccion9/{idFicha}")
public ResponseEntity<?> obtenerFichaSeccion9(@PathVariable Long idFicha) {
    Optional<Ficha9Entity> ficha9Opt = ficha9Repository.findByIdFicha(idFicha);

    if (ficha9Opt.isPresent()) {
        // Si encontramos los datos, los devolvemos.
        return ResponseEntity.ok(ficha9Opt.get());
    } else {
        // Si no, podemos devolver un objeto vacío o un 404.
        // Devolver un objeto vacío con el idFicha es amigable para el frontend.
        Ficha9Entity fichaVacia = new Ficha9Entity();
        fichaVacia.setIdFicha(idFicha);
        return ResponseEntity.ok(fichaVacia);
    }
}
/////////////////////////////////////////////////////////////////////////

@PostMapping("/guardarFichaSeccion10")
public ResponseEntity<Map<String, String>> guardarFichaSeccion10(@RequestBody Ficha10Entity ficha10) {
    Long idFicha = ficha10.getIdFicha();

    if (idFicha == null) {
        return ResponseEntity.badRequest()
            .body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
    }

    ficha10.setIdFichas10(idFicha);
    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();

    Optional<Ficha10Entity> existente = ficha10Repository.findById(ficha10.getIdFichas10());
    Map<String, String> response = new HashMap<>();

    if (existente.isPresent()) {
        Ficha10Entity fichaExistente = existente.get();
        ficha10.setFchRegistro(fichaExistente.getFchRegistro());
        ficha10.setUsuRegistro(fichaExistente.getUsuRegistro());
        ficha10.setFchActualiza(ahora);
        ficha10.setUsuActualiza(usuarioActual);

        response.put("mensaje", "Sección 10 actualizada correctamente");
        response.put("estado", "actualizado");
    } else {
        ficha10.setFchRegistro(ahora);
        ficha10.setUsuRegistro(usuarioActual);
        ficha10.setFchActualiza(null);
        ficha10.setUsuActualiza(null);

        response.put("mensaje", "Sección 10 guardada correctamente");
        response.put("estado", "creado");
    }

    ficha10Repository.save(ficha10);
    return ResponseEntity.ok(response);
}



@GetMapping("/obtenerFichaSeccion10/{idFicha}")
public ResponseEntity<?> obtenerFichaSeccion10(@PathVariable Long idFicha) {
    Optional<Ficha10Entity> ficha10Opt = ficha10Repository.findByIdFicha(idFicha);

    if (ficha10Opt.isPresent()) {
        return ResponseEntity.ok(ficha10Opt.get());
    } else {

        Ficha10Entity fichaVacia = new Ficha10Entity();
        fichaVacia.setIdFicha(idFicha);
        return ResponseEntity.ok(fichaVacia);
    }
}

/////////////////////////////////////////////////////
@PostMapping("/guardarFichaSeccion11")
public ResponseEntity<Map<String, String>> guardarFichaSeccion11(@RequestBody Ficha11Entity ficha11) {
    Long idFicha = ficha11.getIdFicha();

    if (idFicha == null) {
        return ResponseEntity.badRequest()
            .body(Map.of("mensaje", "Error: ID de Ficha no puede ser nulo", "estado", "error"));
    }

    ficha11.setIdFichas11(idFicha);
    String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
    Date ahora = new Date();

    Optional<Ficha11Entity> existente = ficha11Repository.findById(ficha11.getIdFichas11());
    Map<String, String> response = new HashMap<>();

    if (existente.isPresent()) {
        Ficha11Entity fichaExistente = existente.get();
        ficha11.setFchRegistro(fichaExistente.getFchRegistro());
        ficha11.setUsuRegistro(fichaExistente.getUsuRegistro());
        ficha11.setFchActualiza(ahora);
        ficha11.setUsuActualiza(usuarioActual);

        response.put("mensaje", "Sección 11 actualizada correctamente");
        response.put("estado", "actualizado");
    } else {
        ficha11.setFchRegistro(ahora);
        ficha11.setUsuRegistro(usuarioActual);
        ficha11.setFchActualiza(null);
        ficha11.setUsuActualiza(null);

        response.put("mensaje", "Sección 11 guardada correctamente");
        response.put("estado", "creado");
    }

    ficha11Repository.save(ficha11);
    return ResponseEntity.ok(response);
}



// @GetMapping("/obtenerFichaSeccion11/{idFicha}")
// public ResponseEntity<?> obtenerFichaSeccion11(@PathVariable Long idFicha) {
//     Optional<Ficha11Entity> ficha11Opt = ficha11Repository.findByIdFicha(idFicha);

//     if (ficha11Opt.isPresent()) {
//         return ResponseEntity.ok(ficha11Opt.get());
//     } else {
       
//         Ficha11Entity fichaVacia = new Ficha11Entity();
//         fichaVacia.setIdFicha(idFicha);
//         return ResponseEntity.ok(fichaVacia);
//     }
// }

////////////////////////////////////////////////////////////////////////////////////
/// 
///

@PostMapping("/guardarFichaCompleta")
@Transactional
public ResponseEntity<String> guardarFichaCompleta(@RequestBody FichaCompletaDTO fichaCompletaDTO) {
    try {
        // Extraer las entidades del DTO
        FichaEntity ficha = fichaCompletaDTO.getFicha();
        Ficha1Entity ficha1 = fichaCompletaDTO.getFicha1();
        Ficha2Entity ficha2 = fichaCompletaDTO.getFicha2();
        Ficha3Entity ficha3 = fichaCompletaDTO.getFicha3();
        Ficha4Entity ficha4 = fichaCompletaDTO.getFicha4();
        Ficha5Entity ficha5 = fichaCompletaDTO.getFicha5();
        Ficha6Entity ficha6 = fichaCompletaDTO.getFicha6();
        Ficha7Entity ficha7 = fichaCompletaDTO.getFicha7();
        Ficha8Entity ficha8 = fichaCompletaDTO.getFicha8();
        Ficha9Entity ficha9 = fichaCompletaDTO.getFicha9();
        Ficha10Entity ficha10 = fichaCompletaDTO.getFicha10();
        Ficha11Entity ficha11 = fichaCompletaDTO.getFicha11();

        // Validar que las entidades no sean nulas
        if (ficha == null || ficha1 == null || ficha2 == null || ficha3 == null || ficha4 == null || ficha5 == null || ficha6 == null || ficha7 == null || ficha8 == null || ficha9 == null  || ficha10 == null || ficha11 == null) {
            return ResponseEntity.badRequest().body("Error: Datos incompletos en la solicitud.");
        }

        // Guardar la ficha principal
        fichaRepository.save(ficha);

        // Obtener el ID generado para la ficha
        Long idFicha = ficha.getIdFicha();

        // Asociar el ID de la ficha a las secciones
        ficha1.setIdFichas1(idFicha);
        ficha2.setIdFichas2(idFicha);
        ficha3.setIdFichas3(idFicha);
        ficha4.setIdFichas4(idFicha);
        ficha5.setIdFichas5(idFicha);
        ficha6.setIdFichas6(idFicha);
        ficha7.setIdFichas7(idFicha);
        ficha8.setIdFichas8(idFicha);
        ficha9.setIdFichas9(idFicha);
        ficha10.setIdFichas10(idFicha);
        ficha11.setIdFichas11(idFicha);

        // Guardar las secciones
        ficha1Repository.save(ficha1);
        ficha2Repository.save(ficha2);
        ficha3Repository.save(ficha3);
        ficha4Repository.save(ficha4);
        ficha5Repository.save(ficha5);
        ficha6Repository.save(ficha6);
        ficha7Repository.save(ficha7);

        ficha8Repository.save(ficha8);
        ficha9Repository.save(ficha9);
        ficha10Repository.save(ficha10);
        ficha11Repository.save(ficha11);

        return ResponseEntity.ok("Ficha completa guardada correctamente");
    } catch (Exception e) {
        // Manejar errores y devolver una respuesta adecuada
        return ResponseEntity.internalServerError().body("Error al guardar ficha completa: " + e.getMessage());
    }
}


@GetMapping("/obtenerFicha/{id}")
public ResponseEntity<FichaEntity> obtenerFichaPorId(@PathVariable Long id) {
    return fichaRepository.findById(id)
        .map(ResponseEntity::ok)
        .orElse(ResponseEntity.notFound().build());
}




@GetMapping("/obtenerFichaCompleta/{id}")
public ResponseEntity<FichaCompletaDTO> obtenerFichaCompleta(@PathVariable Long id) {
    FichaCompletaDTO dto = fichaService.obtenerFichaCompletaPorId(id);
    System.out.println("🔍 Obteniendo ficha completa para ID: " + id);
System.out.println("Ficha: " + dto.getFicha());
System.out.println("Ficha1: " + dto.getFicha1());
System.out.println("Ficha2: " + (dto.getFicha2() != null ? dto.getFicha2().toString() : "null"));
System.out.println("Ficha3: " + (dto.getFicha3() != null ? dto.getFicha3().toString() : "null"));
System.out.println("Ficha3: " + (dto.getFicha4() != null ? dto.getFicha4().toString() : "null"));


    return ResponseEntity.ok(dto);
}




//////////MONITOREO//////////
 @GetMapping("/resumen-por-region")
public ResponseEntity<List<ResumenFichaPorRegionDTO>> obtenerResumenPorRegion() {
    List<FichaPadronEntity> padron = fichaPadronRepository.findAll();
    List<FichaEntity> fichas = fichaRepository.findAll();

    Map<String, ResumenFichaPorRegionDTO> resumenMap = new HashMap<>();

    for (FichaPadronEntity entidad : padron) {
        String region = entidad.getDes_departament() != null ? entidad.getDes_departament().toUpperCase() : "SIN REGIÓN";

        ResumenFichaPorRegionDTO resumen = resumenMap.getOrDefault(region, new ResumenFichaPorRegionDTO());
        resumen.setRegion(region);
        resumen.setTotal(resumen.getTotal() + 1);

        // Buscar ficha registrada en base al cod_unico
        Optional<FichaEntity> ficha = fichas.stream()
            .filter(f -> f.getCodUnico() != null && f.getCodUnico().equals(entidad.getRuc()))
            .findFirst();

        if (ficha.isPresent()) {
            if ("C".equals(ficha.get().getEstado())) {
                resumen.setCompletas(resumen.getCompletas() + 1);
            } else {
                resumen.setIncompletas(resumen.getIncompletas() + 1);
            }
        } else {
            resumen.setFaltanRegistrar(resumen.getFaltanRegistrar() + 1);
        }

        resumenMap.put(region, resumen);
    }

    // Calcular % de avance
    for (ResumenFichaPorRegionDTO dto : resumenMap.values()) {
        if (dto.getTotal() > 0) {
            double avance = (dto.getCompletas() * 100.0) / dto.getTotal();
            dto.setPorcentajeAvance(Math.round(avance * 100.0) / 100.0);
        }
    }

    return ResponseEntity.ok(new ArrayList<>(resumenMap.values()));
}



////////VALIDAR SECCIONES ///////


@PostMapping("/validarSeccion1")
public ResponseEntity<Map<String, String>> validarSeccion1(@RequestBody Map<String, Long> datos) {
    Long idFicha = datos.get("idFicha");

    if (idFicha == null) {
        return ResponseEntity.badRequest().body(Map.of(
            "mensaje", "ID de ficha no proporcionado",
            "estado", "error"
        ));
    }

    Optional<Ficha1Entity> optional = ficha1Repository.findById(idFicha);
    if (optional.isEmpty()) {
        return ResponseEntity.badRequest().body(Map.of(
            "mensaje", "No se encontró la sección 1 de la ficha",
            "estado", "error"
        ));
    }

    Ficha1Entity ficha = optional.get();
    ficha.setValida_s1("1"); // ✅ Guardamos como validada
    ficha.setFchValida(LocalDate.now());
    ficha.setUsuValida(SecurityContextHolder.getContext().getAuthentication().getName());

    ficha1Repository.save(ficha);

    return ResponseEntity.ok(Map.of(
        "mensaje", "Sección 1 validada correctamente",
        "estado", "validado"
    ));
}








@PostMapping("/validarSeccion2")
public ResponseEntity<Map<String, String>> validarSeccion2(@RequestBody Map<String, Long> datos) {
    Long idFicha = datos.get("idFicha");

    if (idFicha == null) {
        return ResponseEntity.badRequest().body(Map.of(
            "mensaje", "ID de ficha no proporcionado",
            "estado", "error"
        ));
    }

    Optional<Ficha2Entity> optional = ficha2Repository.findById(idFicha);
    if (optional.isEmpty()) {
        return ResponseEntity.badRequest().body(Map.of(
            "mensaje", "No se encontró la sección 2 de la ficha",
            "estado", "error"
        ));
    }

    Ficha2Entity ficha = optional.get();
    ficha.setValida_s2("1"); // ✅ Guardamos como validada
    ficha.setFchValida(LocalDate.now());
    ficha.setUsuValida(SecurityContextHolder.getContext().getAuthentication().getName());

    ficha2Repository.save(ficha);

    return ResponseEntity.ok(Map.of(
        "mensaje", "Sección 2 validada correctamente",
        "estado", "validado"
    ));
}

/////////adjuntar archivos/////

@PostMapping("/adjuntar-archivo")
public ResponseEntity<?> subirArchivo(
        @RequestParam("archivo_adjunto") MultipartFile[] archivos,
        
        // CORRECCIÓN: Se elimina el parámetro 'id_input_file'.
        
        @RequestParam("id_ficha") Long idFicha) {

    try {
        for (MultipartFile archivo : archivos) {
            if (!archivo.isEmpty()) {
                // CORRECCIÓN: La llamada al servicio ahora solo pasa los parámetros necesarios.
                // Tu ArchivoService debe tener un método guardarArchivo que acepte estos 2 parámetros.
                archivoService.guardarArchivo(archivo, idFicha);
            }
        }

        // Devolver lista actualizada (ahora solo se busca por idFicha).
        List<FichaArchivoEntity> lista = archivoService.listarArchivos(idFicha);

        return ResponseEntity.ok(Map.of(
                "mensaje", "Archivos subidos correctamente",
                "estado", "OK",
                "archivos", lista
        ));

    } catch (Exception e) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of(
                "mensaje", "Error al subir archivos: " + e.getMessage(),
                "estado", "ERROR"
        ));
    }
}






    @DeleteMapping("/archivo/eliminar/{id}")
    public ResponseEntity<?> eliminarArchivo(@PathVariable Long id) {
        try {
            archivoService.eliminarArchivo(id);
            //return ResponseEntity.ok("Archivo eliminado correctamente.");

            return ResponseEntity.ok(Map.of(
                    "mensaje", "Archivo eliminado correctamente",
                    "estado", "OK"
                ));

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Archivo no encontrado.");
        }
    }

@GetMapping("/archivos/{id}/descargar")
    public ResponseEntity<Resource> descargarArchivo(@PathVariable Long id) {

        // 1. Buscar el archivo en la base de datos usando solo su ID único.
        FichaArchivoEntity archivo = archivoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Archivo no encontrado en la base de datos con ID: " + id));

        try {
            // 2. Obtener la ruta del archivo en el disco.
            Path filePath = Paths.get(archivo.getRutaArchivo());
            
            // --- Log de Depuración ---
            logger.info("Intentando acceder al archivo en la ruta: {}", filePath.toAbsolutePath());

            Resource resource = new UrlResource(filePath.toUri());

            // 3. Verificaciones separadas para un mejor diagnóstico.
            if (!resource.exists()) {
                logger.error("El archivo NO EXISTE en la ruta: {}", filePath.toAbsolutePath());
                throw new RuntimeException("Error crítico: El archivo físico no fue encontrado en el servidor.");
            }
            if (!resource.isReadable()) {
                logger.error("El archivo EXISTE pero NO SE PUEDE LEER en la ruta: {}", filePath.toAbsolutePath());
                throw new RuntimeException("Error crítico: No se tienen permisos para leer el archivo en el servidor.");
            }

            // 4. Construir y devolver la respuesta. Spring se encarga del resto.
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + archivo.getNombreOriginal() + "\"")
                    .body(resource);

        } catch (MalformedURLException e) {
            logger.error("La ruta del archivo almacenada en la base de datos es inválida: {}", archivo.getRutaArchivo(), e);
            throw new RuntimeException("Error: La ruta del archivo es inválida.");
        } catch (Exception e) {
            // Captura cualquier otra excepción inesperada durante el proceso.
            logger.error("Error inesperado al intentar descargar el archivo con ID: {}", id, e);
            throw new RuntimeException("Error interno del servidor al procesar la descarga.");
        }
    }






     @GetMapping("/fichas/{idFicha}/archivos")
    public ResponseEntity<List<FichaArchivoEntity>> listarArchivosPorFicha(
            @PathVariable("idFicha") Long idFicha) {
        
        // Asume que tu servicio de backend tiene un método para buscar por 'idFicha'.
        List<FichaArchivoEntity> archivos = archivoRepository.findByIdFichaOrderByIdDesc(idFicha); 
        return ResponseEntity.ok(archivos);
    }



    @GetMapping("/seccion1/listar")
        public ResponseEntity<List<Ficha1Entity>> listarFichasSeccion1() {
            List<Ficha1Entity> fichas = ficha1Repository.findAll();
            return ResponseEntity.ok(fichas);
        }




      @PatchMapping("/actualizarValidaS1")
    public ResponseEntity<?> actualizarValidaS1(@RequestBody Ficha1Entity request) {
        try {
            fichaService.actualizarValidaS1(request.getIdFichas1(), request.getValida_s1());
            return ResponseEntity.ok(new ResponseMessage("Sección 1 validada correctamente."));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 1."));
        }
    }



        @PatchMapping("/actualizarValidaS2")
    public ResponseEntity<?> actualizarValidaS2(@RequestBody Ficha2Entity request) {
        try {
            fichaService.actualizarValidaS2(request.getIdFichas2(), request.getValida_s2());
            return ResponseEntity.ok(new ResponseMessage("Sección 1 validada correctamente."));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 1."));
        }
    }

    @PatchMapping("/actualizarValidaS3")
public ResponseEntity<?> actualizarValidaS3(@RequestBody Ficha3Entity request) {
    try {
        fichaService.actualizarValidaS3(request.getIdFichas3(), request.getValida_s3());
        return ResponseEntity.ok(new ResponseMessage("Sección 3 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 3."));
    }
}

@PatchMapping("/actualizarValidaS4")
public ResponseEntity<?> actualizarValidaS4(@RequestBody Ficha4Entity request) {
    try {
        fichaService.actualizarValidaS4(request.getIdFichas4(), request.getValida_s4());
        return ResponseEntity.ok(new ResponseMessage("Sección 4 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 4."));
    }
}

@PatchMapping("/actualizarValidaS5")
public ResponseEntity<?> actualizarValidaS5(@RequestBody Ficha5Entity request) {
    try {
        fichaService.actualizarValidaS5(request.getIdFichas5(), request.getValida_s5());
        return ResponseEntity.ok(new ResponseMessage("Sección 5 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 5."));
    }
}

@PatchMapping("/actualizarValidaS6")
public ResponseEntity<?> actualizarValidaS6(@RequestBody Ficha6Entity request) {
    try {
        fichaService.actualizarValidaS6(request.getIdFichas6(), request.getValida_s6());
        return ResponseEntity.ok(new ResponseMessage("Sección 6 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 6."));
    }
}

@PatchMapping("/actualizarValidaS7")
public ResponseEntity<?> actualizarValidaS7(@RequestBody Ficha7Entity request) {
    try {
        fichaService.actualizarValidaS7(request.getIdFichas7(), request.getValida_s7());
        return ResponseEntity.ok(new ResponseMessage("Sección 7 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 7."));
    }
}

@PatchMapping("/actualizarValidaS8")
public ResponseEntity<?> actualizarValidaS8(@RequestBody Ficha8Entity request) {
    try {
        fichaService.actualizarValidaS8(request.getIdFichas8(), request.getValida_s8());
        return ResponseEntity.ok(new ResponseMessage("Sección 8 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 7."));
    }
}


@PatchMapping("/actualizarValidaS9")
public ResponseEntity<?> actualizarValidaS9(@RequestBody Ficha9Entity request) {
    try {
        fichaService.actualizarValidaS9(request.getIdFichas9(), request.getValida_s9());
        return ResponseEntity.ok(new ResponseMessage("Sección 9 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 9."));
    }
}

@PatchMapping("/actualizarValidaS10")
public ResponseEntity<?> actualizarValidaS10(@RequestBody Ficha10Entity request) {
    try {
        fichaService.actualizarValidaS10(request.getIdFichas10(), request.getValida_s10());
        return ResponseEntity.ok(new ResponseMessage("Sección 10 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 10."));
    }
}

@PatchMapping("/actualizarValidaS11")
public ResponseEntity<?> actualizarValidaS11(@RequestBody Ficha11Entity request) {
    try {
        fichaService.actualizarValidaS11(request.getIdFichas11(), request.getValida_s11());
        return ResponseEntity.ok(new ResponseMessage("Sección 11 validada correctamente."));
    } catch (Exception e) {
        return ResponseEntity.status(500).body(new ResponseMessage("Error al validar la sección 11."));
    }
}
  


//    @GetMapping("/listar")
//     public List<ReporteEstadisticoDTO> listarReportes() {
//         return reporteService.listarReportes();
//     }


    @PutMapping("/marcar-validada/{idFicha}")
public ResponseEntity<?> marcarFichaComoValidada(@PathVariable Long idFicha) {
    Optional<FichaEntity> fichaOpt = fichaRepository.findById(idFicha);
    if (fichaOpt.isPresent()) {
        FichaEntity ficha = fichaOpt.get();
        ficha.setFlagValidar("1");
        fichaRepository.save(ficha);
        return ResponseEntity.ok("Ficha marcada como validada.");
    } else {
        return ResponseEntity.notFound().build();
    }
}

////////////////////////// SECCION 3 ////////////////////////////////////
/// 
/**
 * Endpoint para guardar o actualizar la información de Personal (Tabla 3.1).
 * Utiliza el DTO JuvenilesPersonalS3Dto y sigue un patrón de "buscar y luego guardar".
 * @param dto El objeto con los datos del personal desde el frontend.
 * @return Una respuesta con el estado y un mensaje de éxito o error.
 */
@PostMapping("/guardarPersonalS3")
public ResponseEntity<Map<String, String>> guardarPersonalS3(@RequestBody JuvenilesPersonalS3Dto dto) {
    Map<String, String> response = new HashMap<>();

    try {
        // 1. Validación de datos mínimos requeridos
        if (dto.getIdFicha() == null || dto.getCargo() == null || dto.getCargo().isBlank()) {
            response.put("estado", "error");
            response.put("mensaje", "Faltan datos clave (Ficha o Cargo).");
            return ResponseEntity.badRequest().body(response);
        }

        // 2. Búsqueda de la entidad existente para determinar si es CREACIÓN o ACTUALIZACIÓN
        // Usamos la combinación Ficha + Cargo como clave de negocio.
        Optional<JuvenilesPersonalS3> existenteOpt = juvenilesPersonalS3Repository
            .findByIdFichaAndCargo(dto.getIdFicha(), dto.getCargo());

        // Si existe, se usa. Si no, se crea una nueva instancia.
        JuvenilesPersonalS3 entidad = existenteOpt.orElse(new JuvenilesPersonalS3());

        // 3. Mapeo de campos desde el DTO a la Entidad
       // Mapeo de campos generales
            entidad.setIdFicha(dto.getIdFicha());
            entidad.setCargo(dto.getCargo());
            entidad.setTotal(dto.getTotal());
            entidad.setPersonalRequerido(dto.getPersonalRequerido());
            entidad.setGestionesRealizadas(dto.getGestionesRealizadas());

            // Mapeo de los nuevos campos numéricos detallados
            entidad.setCantidadMujeres(dto.getCantidadMujeres());
            entidad.setCantidadHombres(dto.getCantidadHombres());
            entidad.setRegimen728(dto.getRegimen728());
            entidad.setRegimen1057(dto.getRegimen1057());
            entidad.setRegimen276(dto.getRegimen276());
            entidad.setRegimenLocacion(dto.getRegimenLocacion());

        // 4. Lógica de Auditoría
        String usuario = SecurityContextHolder.getContext().getAuthentication().getName();
        LocalDate ahora = LocalDate.now();

        if (existenteOpt.isPresent()) {
            // Es una actualización
            entidad.setUsuActualiza(usuario);
            entidad.setFchActualiza(ahora);
            response.put("mensaje", "Registro de personal actualizado correctamente.");
        } else {
            // Es un nuevo registro
            entidad.setUsuRegistro(usuario);
            entidad.setFchRegistro(ahora);
            response.put("mensaje", "Registro de personal guardado correctamente.");
        }

        // 5. Persistencia en la Base de Datos
        juvenilesPersonalS3Repository.save(entidad);

        response.put("estado", "ok");
        return ResponseEntity.ok(response);

    } catch (Exception ex) {
        ex.printStackTrace(); // Log del error en la consola del servidor
        response.put("estado", "error");
        response.put("mensaje", "Error inesperado en el servidor al guardar los datos del personal.");
        return ResponseEntity.internalServerError().body(response);
    }
}



  @GetMapping("/personalE/{idFicha}")
        public ResponseEntity<List<JuvenilesPersonalS3Dto>> obtenerPersonal(@PathVariable Long idFicha) {
            List<JuvenilesPersonalS3Dto> personalE = juvenilesPersonalS3Repository
                .findByIdFichaOrderById3Desc(idFicha)
                .stream()
                .map(JuvenilesPersonalS3Dto::new)
                .toList();

            return ResponseEntity.ok(personalE);
        }




        
/**
 * Elimina un registro de Personal por su ID y el ID de la Ficha a la que pertenece.
 * @param id3 El ID del registro de personal a eliminar.
 * @param idFicha El ID de la ficha (para validación y seguridad).
 * @return ResponseEntity 204 (No Content) si es exitoso, o 404 (Not Found) si no se encuentra.
 */
@DeleteMapping("/personal/{id3}")
public ResponseEntity<?> eliminarPersonal(
        @PathVariable Long id3,
        @RequestParam Long idFicha) {

    // 1. Buscamos la ENTIDAD en la base de datos.
    // La variable debe ser del tipo correcto que devuelve el repositorio: Optional<JuvenilesPersonalS3>
    Optional<JuvenilesPersonalS3> personalEntityOptional = juvenilesPersonalS3Repository.findById3AndIdFicha(id3, idFicha);

    // 2. Verificamos si la entidad fue encontrada.
    if (personalEntityOptional.isPresent()) {
        
        // Obtenemos la instancia real de la Entidad desde el Optional.
        JuvenilesPersonalS3 entidadAEliminar = personalEntityOptional.get();
        
        // 3. Pasamos la ENTIDAD (y no el DTO) al método delete.
        juvenilesPersonalS3Repository.delete(entidadAEliminar);
        
        // 4. Retornamos la respuesta HTTP estándar para un DELETE exitoso.
        return ResponseEntity.noContent().build();

    } else {
        // Si no se encuentra, retornamos 404 Not Found con un mensaje claro.
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                             .body("No se encontró el registro del personal con ID " + id3 + " para la ficha especificada.");
    }
}




//   @GetMapping("/seccion1/{idFicha}")
//   public ResponseEntity<Ficha1Dto> getFicha1(@PathVariable Long idFicha) {
//     Ficha1Dto dto = fichaService.buscarFicha1PorIdFicha(idFicha);
//     return (dto == null) ? ResponseEntity.notFound().build() : ResponseEntity.ok(dto);
//   }


   @GetMapping("/seccion1/{idFicha}")
  public ResponseEntity<Ficha1Dto> getFicha1(@PathVariable Long idFicha) {
    Ficha1Dto dto = ficha1Service.buscarFicha1PorIdFicha(idFicha);
    return (dto != null) ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
  }


}
