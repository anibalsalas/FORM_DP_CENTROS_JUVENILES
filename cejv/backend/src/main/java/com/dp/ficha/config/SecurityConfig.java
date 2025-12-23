

package com.dp.ficha.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    private final JwTFilter jwtFilter;

    public SecurityConfig(JwTFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.addAllowedOriginPattern("*"); 
        configuration.addAllowedMethod("*");
        configuration.addAllowedHeader("*");
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                    .requestMatchers("/api/auth/**").permitAll()
                    .requestMatchers("/api/ficha/adjuntar-archivo").permitAll()
                    .requestMatchers("/api/ficha/seccion1/listar").permitAll()
                    .requestMatchers("/api/ficha/guardarFichaSeccion4").permitAll()
                    .requestMatchers("/api/usuario-roles/**").permitAll()
                    .requestMatchers("/api/ficha/guardarTerrenoE").permitAll()
                    .requestMatchers("/api/ficha/existe-edificacion").permitAll()
                    .requestMatchers("/api/ficha/existe-edificacion3").permitAll()
                     .requestMatchers("/api/ficha/guardarTerrenoE3").permitAll()
                    .requestMatchers("/api/ficha/terreno/**").permitAll()
                    .requestMatchers("/api/ficha/obtenerFichaSeccion8").permitAll()
                    .requestMatchers("/api/reportes/**").authenticated()
                    .requestMatchers("/api/ficha/**").permitAll()    
                    .anyRequest().authenticated()
            )
            .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
