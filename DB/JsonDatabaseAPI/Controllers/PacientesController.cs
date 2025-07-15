using Microsoft.AspNetCore.Mvc;
using JsonDatabaseAPI.Models;
using System.Collections.Generic;
using System.Linq; // Necesario para la búsqueda
using System.IO; // Necesario para la manipulación de archivos

namespace JsonDatabaseAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PacientesController : ControllerBase
    {
        private readonly JsonDatabaseService _db;

        public PacientesController()
        {
            string currentDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string jsonFilePath = Path.Combine(currentDirectory, "datastore.json");
            _db = new JsonDatabaseService(jsonFilePath);
        }

        // Obtener todos los pacientes
        [HttpGet]
        public ActionResult<List<Paciente>> Get()
        {
            var dataStore = _db.LoadData();
            return dataStore.Pacientes;
        }

        // Obtener un paciente por ID
        [HttpGet("{id}")]
        public ActionResult<Paciente> Get(int id)
        {
            var dataStore = _db.LoadData();
            var paciente = dataStore.Pacientes.Find(p => p.Id == id);
            if (paciente == null)
            {
                return NotFound();
            }
            return paciente;
        }

        // Obtener un paciente por email
        [HttpGet("byemail")]
        public ActionResult<List<Paciente>> GetByEmail(string email)
        {
            var dataStore = _db.LoadData();
            var pacientes = dataStore.Pacientes.Where(p => p.Email == email).ToList();
            
            if (!pacientes.Any())
            {
                return NotFound("Paciente no encontrado."); // Retorna 404 si no se encuentra
            }

            return pacientes; // Retorna la lista de pacientes que coinciden
        }

        // Registrar un nuevo paciente
        [HttpPost]
        public ActionResult<Paciente> Post([FromBody] Paciente nuevoPaciente)
        {
            var dataStore = _db.LoadData();
            nuevoPaciente.Id = dataStore.Pacientes.Count + 1;
            dataStore.Pacientes.Add(nuevoPaciente);
            _db.SaveData(dataStore);
            return CreatedAtAction(nameof(Get), new { id = nuevoPaciente.Id }, nuevoPaciente);
        }

        // Inicio de sesión de un paciente (nuevo método)
        [HttpPost("login")]
        public ActionResult<Paciente> Login([FromBody] Paciente pacienteLogin)
        {
            var dataStore = _db.LoadData();

            // Buscar paciente por email y password
            var paciente = dataStore.Pacientes.FirstOrDefault(p => p.Email == pacienteLogin.Email && p.Password == pacienteLogin.Password);

            if (paciente == null)
            {
                return Unauthorized("Credenciales incorrectas"); // Retorna 401 si no coincide
            }

            return Ok(paciente); // Retorna 200 con la información del paciente si coincide
        }
        [HttpGet("verificarEmail")]
        public ActionResult<List<Paciente>> verificarEmail(string email)
        {
            var dataStore = _db.LoadData();
            var pacientes = dataStore.Pacientes.Where(p => p.Email == email).ToList();

            if (!pacientes.Any())
            {
                return new List<Paciente>(); // Retorna una lista vacía si no se encuentra el paciente
            }

            return pacientes;  // Retorna la lista de pacientes si hay coincidencias
        }
    }
}
