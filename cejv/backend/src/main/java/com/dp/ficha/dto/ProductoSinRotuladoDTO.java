
package com.dp.ficha.dto;

import java.util.List;

public class ProductoSinRotuladoDTO {
  private Long idFicha;
  private List<ProductoDTO> productos;

  public static class ProductoDTO {
    private String tipo;
    private Integer cantidad;
  }
}
