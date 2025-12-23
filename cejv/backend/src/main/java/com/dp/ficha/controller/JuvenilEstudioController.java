package com.dp.ficha.controller;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.dp.ficha.dto.JuvenilEstudioS8Dto;
import com.dp.ficha.entity.JuvenilesS8EstudiosEntity;
import com.dp.ficha.exception.ResourceNotFoundException;
import com.dp.ficha.repository.JuvenilEstudioS8Repository;
import com.dp.ficha.service.VariableSistemaLocalService;
import com.dp.ficha.service.VariableSistemaService;

import io.swagger.v3.oas.annotations.parameters.RequestBody;
import jakarta.transaction.Transactional;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/ficha")
public class JuvenilEstudioController {

     @Autowired
    VariableSistemaLocalService variableSistemaLocalService;

    @Autowired
    VariableSistemaService variableSistemaService;

    

    @Autowired
    private JuvenilEstudioS8Repository juvenilEstudioRepository;

    /**
     * REFACTORIZADO: Obtiene todos los registros de estudios para una ficha específica.
     */
    @GetMapping("/{idFicha}/estudiosS8")
    public ResponseEntity<List<JuvenilEstudioS8Dto>> obtenerTodosPorFicha(@PathVariable Long idFicha) {
        List<JuvenilEstudioS8Dto> estudios = juvenilEstudioRepository
                .findByIdFichaOrderByIdEstudioDesc(idFicha) // Se llama al nuevo método del repositorio
                .stream()
                .map(JuvenilEstudioS8Dto::new) // Se usa la referencia al constructor del DTO
                .toList(); // Se usa .toList() (para Java 16+), más conciso.

        return ResponseEntity.ok(estudios);
    }

    /**
     * REFACTORIZADO: Crea un nuevo registro de estudio.
     */
    @PostMapping("/{idFicha}/estudiosS8")
    @Transactional
    public ResponseEntity<JuvenilEstudioS8Dto> crearEstudio(
            @PathVariable Long idFicha, 
            @RequestBody JuvenilEstudioS8Dto dto) {
        
    String usuario_usu = "";
    String codi_depe_tde = "";
    if (dto.getIdFicha() != null) {
        return ResponseEntity.badRequest().body(null); // O lanzar una excepción controlada
    }
                
            String usuarioActual = SecurityContextHolder.getContext().getAuthentication().getName();
           // Date ahora = new Date();


            usuario_usu = variableSistemaService.userID().trim().toUpperCase();
          //  fecha_hora = variableSistemaLocalService.getFecha_hora_sistema();
            codi_depe_tde = variableSistemaLocalService.dependenciaFisicaPersonal(usuario_usu.trim());
            

        // El mapeo de DTO a Entidad se hace inline
        JuvenilesS8EstudiosEntity nuevaEntidad = new JuvenilesS8EstudiosEntity();
        nuevaEntidad.setIdFicha(idFicha); // Se toma del path
        nuevaEntidad.setUniversidad(dto.getUniversidad());
        nuevaEntidad.setCarreraUniversitaria(dto.getCarreraUniversitaria());
        nuevaEntidad.setCantidadAdolescentes(dto.getCantidadAdolescentes());
        
        // Auditoría
            nuevaEntidad.setFchRegistro(LocalDate.now());
            nuevaEntidad.setUsuRegistro(usuarioActual);
            nuevaEntidad.setFchActualiza(null);
            nuevaEntidad.setUsuActualiza(null);

        JuvenilesS8EstudiosEntity entidadGuardada = juvenilEstudioRepository.save(nuevaEntidad);
        
        // Se devuelve el nuevo DTO usando el constructor de mapeo
        return new ResponseEntity<>(new JuvenilEstudioS8Dto(entidadGuardada), HttpStatus.CREATED);
    }
    
    /**
     * REFACTORIZADO: Actualiza un registro de estudio existente.
     */
    @PutMapping("/{idFicha}/estudiosS8/{idEstudio}")
    @Transactional
    public ResponseEntity<JuvenilEstudioS8Dto> actualizarEstudio(
            @PathVariable Long idFicha, 
            @PathVariable Long idEstudio, 
            @RequestBody JuvenilEstudioS8Dto dto) {
        
        // CORRECCIÓN: Se utiliza la sintaxis correcta para la expresión lambda,
        // que debe devolver una instancia de la excepción.
        JuvenilesS8EstudiosEntity entidadExistente = juvenilEstudioRepository.findById(idEstudio)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró el registro con ID: " + idEstudio));
        
        // Actualización de campos
        entidadExistente.setUniversidad(dto.getUniversidad());
        entidadExistente.setCarreraUniversitaria(dto.getCarreraUniversitaria());
        entidadExistente.setCantidadAdolescentes(dto.getCantidadAdolescentes());
        
        // Auditoría
        entidadExistente.setUsuActualiza("");
        entidadExistente.setFchActualiza(LocalDate.now());

        JuvenilesS8EstudiosEntity entidadActualizada = juvenilEstudioRepository.save(entidadExistente);
        
        return ResponseEntity.ok(new JuvenilEstudioS8Dto(entidadActualizada));
    }

    /**
     * Elimina un registro (sin cambios en su lógica).
     */
    @DeleteMapping("/{idFicha}/estudiosS8/{idEstudio}")
    @Transactional
    public ResponseEntity<Void> eliminarEstudio(
            @PathVariable Long idFicha, 
            @PathVariable Long idEstudio) {
        
        if (!juvenilEstudioRepository.existsById(idEstudio)) {
            throw new ResourceNotFoundException("No se puede eliminar. No se encontró registro con ID: " + idEstudio);
        }
        
        juvenilEstudioRepository.deleteById(idEstudio);
        return ResponseEntity.noContent().build();
    }
}
