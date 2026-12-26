package edu.eidy.aplicacion.controladores;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import edu.eidy.aplicacion.hibernate.entidades.ThReparacion;
import edu.eidy.aplicacion.hibernate.repositorios.ThReparacionRepositorio;
import edu.eidy.aplicacion.modelos.ReparacionModelo;

@CrossOrigin(origins = "*", allowedHeaders = "*", methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
@RestController
@RequestMapping("/reparaciones")
public class ReparacionesControlador 
{
	public ReparacionesControlador(ThReparacionRepositorio repo)
	{
		this.repo = repo;
	}
	
	private ThReparacionRepositorio repo;
	
	@GetMapping("/listar")
	public ResponseEntity<List<ReparacionModelo>> listar()
	{
		List<ReparacionModelo> lsModelos = new ArrayList<ReparacionModelo>();
		ReparacionModelo modelo;
		List<ThReparacion> lsEntidades = this.repo.findAll();
		
		for(ThReparacion entidad: lsEntidades)
		{
			modelo = ReparacionModelo.entidadToModelo(entidad);
			lsModelos.add(modelo);
		}
		
		return ResponseEntity.ok(lsModelos);
	}
	
	@GetMapping("/leer/{id}")
	public ResponseEntity<ReparacionModelo> leer(@PathVariable("id") long idReparacion)
	{
		ReparacionModelo modelo;
		ThReparacion entidad = this.repo.findById(idReparacion).orElse(null);
		
		if(entidad == null)
		{
			return ResponseEntity.notFound().build(); // 404
		}
		
		modelo = ReparacionModelo.entidadToModelo(entidad);
		return ResponseEntity.ok(modelo);	// 200
	}
	
	@PostMapping("/nuevo")
	public ResponseEntity<Void> nuevo(@RequestBody ReparacionModelo modelo)
	{
		ThReparacion entidad = ReparacionModelo.modeloToEntidad(modelo);
		URI url;
		
		if(this.repo.existsById(entidad.getIdReparacion()))
		{
			return ResponseEntity.status(HttpStatus.CONFLICT).build();
		}
		
		entidad = this.repo.save(entidad);
		url = URI.create("/leer/" + entidad.getIdReparacion());
		
		return ResponseEntity.created(url).build();
	}
	
	@PutMapping("/editar/{id}")
	public ResponseEntity<Void> editar(@PathVariable("id") long idReparacion, @RequestBody ReparacionModelo modelo)
	{
		ThReparacion entidadNEW = ReparacionModelo.modeloToEntidad(modelo);
		ThReparacion entidadOLD;
		
		if(this.repo.existsById(idReparacion) == false)
		{
			return ResponseEntity.notFound().build();
		}
		
		entidadOLD = this.repo.findById(idReparacion).orElse(null);
		
		// entidadOLD.setIdProducto(entidadNEW.getIdReparacion());
		entidadOLD.setServicio(entidadNEW.getServicio());
		entidadOLD.setPrecio(entidadNEW.getPrecio());
		entidadOLD.setHoras(entidadNEW.getHoras());
		
		this.repo.save(entidadOLD);
		return ResponseEntity.ok().build();
	}
	
	@DeleteMapping("/eliminar/{id}")
	public ResponseEntity<Void> eliminar(@PathVariable("id") long idReparacion)
	{
		if(this.repo.existsById(idReparacion) == false)
		{
			return ResponseEntity.notFound().build();
		}
		
		this.repo.deleteById(idReparacion);
		return ResponseEntity.ok().build();
	}
}
