package com.dp.ficha.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.dp.ficha.entity.UsuarioEntity;

public interface UsuarioRepository extends JpaRepository<UsuarioEntity, String> {
 

   @Query(
    value = "SELECT * FROM SIGA.USUARIO " +
            "WHERE TRIM(UPPER(USUARIO_USU)) = TRIM(UPPER(:usuarioUsu)) " +
            "AND TRIM(TPIRCNE) = TRIM(:passwordUsu)", 
    nativeQuery = true
)
UsuarioEntity loginNativo(
    @Param("usuarioUsu") String usuarioUsu,
    @Param("passwordUsu") String passwordUsu
);


}
    

