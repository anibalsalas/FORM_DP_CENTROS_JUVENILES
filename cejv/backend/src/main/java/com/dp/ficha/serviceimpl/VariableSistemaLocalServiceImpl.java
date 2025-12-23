package com.dp.ficha.serviceimpl;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.dp.ficha.entity.TdependenciasEntity;
import com.dp.ficha.entity.UsuarioEntity;
import com.dp.ficha.repository.TdependenciasRepository;
import com.dp.ficha.repository.UsuarioRepository;
import com.dp.ficha.service.VariableSistemaLocalService;

@Service
public class VariableSistemaLocalServiceImpl implements VariableSistemaLocalService {

    @Autowired
    private TdependenciasRepository tdependenciasRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    public Timestamp getFechaHoraSistema() {
        return new Timestamp(new Date().getTime());
    }

    @Override
    public UsuarioEntity getUsuario(String usuarioUsu) {
        return usuarioRepository.findById(usuarioUsu).orElse(null);
    }

    @Override
    public List<TdependenciasEntity> getDropdownDependenciasGeneral() {
        return tdependenciasRepository.findAll();
    }

    @Override
    public String dependenciaFisicaPersonal(String usuarioUsu) {
        UsuarioEntity usuario = usuarioRepository.findById(usuarioUsu).orElse(null);
        return usuario != null ? usuario.getCodiDepeTde() : null;
    }

    @Override
    public TdependenciasEntity getDependencia(String codiDepeTde) {
        return tdependenciasRepository.findById(codiDepeTde).orElse(null);
    }

    // @Override
    // public String esJefeOficina(String usuarioUsu) {
    //     return "N"; // Pendiente de tu lógica de negocio real
    // }

    @Override
    public List<TdependenciasEntity> listarODsMODs() {
        return tdependenciasRepository.findODsMODs();
    }

    @Override
    public boolean enviarCorreo(String[] addresses, String subject, String mensaje) {
        return true; 
    }
}
