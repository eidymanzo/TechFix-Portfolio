package edu.eidy.aplicacion.hibernate.repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import edu.eidy.aplicacion.hibernate.entidades.ThReparacion;

@Repository
public interface ThReparacionRepositorio extends JpaRepository<ThReparacion, Long> 
{
	
}
