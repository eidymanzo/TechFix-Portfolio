package edu.eidy.aplicacion.hibernate.entidades;

import java.io.Serializable;
import jakarta.persistence.*;
import java.math.BigDecimal;


/**
 * The persistent class for the TH_REPARACION database table.
 * 
 */
@Entity
@Table(name="TH_REPARACION")
@NamedQuery(name="ThReparacion.findAll", query="SELECT t FROM ThReparacion t")
public class ThReparacion implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	@Column(name="ID_REPARACION")
	private long idReparacion;

	private BigDecimal horas;

	private BigDecimal precio;

	private String servicio;

	public ThReparacion() {
	}

	public long getIdReparacion() {
		return this.idReparacion;
	}

	public void setIdReparacion(long idReparacion) {
		this.idReparacion = idReparacion;
	}

	public BigDecimal getHoras() {
		return this.horas;
	}

	public void setHoras(BigDecimal horas) {
		this.horas = horas;
	}

	public BigDecimal getPrecio() {
		return this.precio;
	}

	public void setPrecio(BigDecimal precio) {
		this.precio = precio;
	}

	public String getServicio() {
		return this.servicio;
	}

	public void setServicio(String servicio) {
		this.servicio = servicio;
	}

}