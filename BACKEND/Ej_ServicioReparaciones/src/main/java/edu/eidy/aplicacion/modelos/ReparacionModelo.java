package edu.eidy.aplicacion.modelos;

import java.math.BigDecimal;

import edu.eidy.aplicacion.hibernate.entidades.ThReparacion;

public class ReparacionModelo 
{
	public long idReparacion;
	public BigDecimal horas;
	public BigDecimal precio;
	public String servicio;
	
	public static ThReparacion modeloToEntidad(ReparacionModelo modelo)
	{
		ThReparacion entidad = new ThReparacion();
		
		entidad.setIdReparacion(modelo.idReparacion);
		entidad.setHoras(modelo.horas);
		entidad.setPrecio(modelo.precio);
		entidad.setServicio(modelo.servicio);
		
		return entidad;
	}
	
	public static ReparacionModelo entidadToModelo(ThReparacion entidad)
	{
		ReparacionModelo modelo = new ReparacionModelo();
		
		modelo.idReparacion = entidad.getIdReparacion();
		modelo.horas = entidad.getHoras();
		modelo.precio = entidad.getPrecio();
		modelo.servicio = entidad.getServicio();
		
		return modelo;
	}
}
