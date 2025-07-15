using Microsoft.AspNetCore.Mvc;
using JsonDatabaseAPI.Models;
using System.Collections.Generic;
using System.Linq; // Necesario para la búsqueda

namespace JsonDatabaseAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NutricionistasController : ControllerBase
    {
        private readonly JsonDatabaseService _db;

        public NutricionistasController()
        {
            string currentDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string jsonFilePath = Path.Combine(currentDirectory, "datastore.json");
            _db = new JsonDatabaseService(jsonFilePath);
        }

        // Obtener todos los nutricionistas
        [HttpGet]
        public ActionResult<List<Nutricionista>> Get()
        {
            var dataStore = _db.LoadData();
            return dataStore.Nutricionistas;
        }

        // Obtener un nutricionista por ID
        [HttpGet("{id}")]
        public ActionResult<Nutricionista> Get(int id)
        {
            var dataStore = _db.LoadData();
            var nutricionista = dataStore.Nutricionistas.Find(n => n.Id == id);
            if (nutricionista == null)
            {
                return NotFound();
            }
            return nutricionista;
        }

        // Registrar un nuevo nutricionista
        [HttpPost]
        public ActionResult<Nutricionista> Post([FromBody] Nutricionista nuevoNutricionista)
        {
            var dataStore = _db.LoadData();
            nuevoNutricionista.Id = dataStore.Nutricionistas.Count + 1;
            dataStore.Nutricionistas.Add(nuevoNutricionista);
            _db.SaveData(dataStore);
            return CreatedAtAction(nameof(Get), new { id = nuevoNutricionista.Id }, nuevoNutricionista);
        }

        // Método para asociar pacientes a un nutricionista
        [HttpPut("{id}/asociar-pacientes")]
        public ActionResult<Nutricionista> AsociarPacientes(int id, [FromBody] List<int> pacienteIds)
        {
            var dataStore = _db.LoadData();
            var nutricionista = dataStore.Nutricionistas.Find(n => n.Id == id);
            
            if (nutricionista == null)
            {
                return NotFound();
            }

            var pacientesYaAsociados = new List<int>();
            var nuevosPacientes = new List<int>();

            // Verificar si el paciente ya está asociado al nutricionista
            foreach (var pacienteId in pacienteIds)
            {
                if (nutricionista.PacienteIds.Contains(pacienteId))
                {
                    pacientesYaAsociados.Add(pacienteId); // Agregar a la lista de pacientes ya asociados
                }
                else
                {
                    nuevosPacientes.Add(pacienteId); // Pacientes que no están asociados
                    nutricionista.PacienteIds.Add(pacienteId);
                }
            }

            if (pacientesYaAsociados.Count > 0)
            {
                return BadRequest($"Los siguientes pacientes ya están asociados: {string.Join(", ", pacientesYaAsociados)}");
            }

            // Guardar los cambios si hay nuevos pacientes agregados
            if (nuevosPacientes.Count > 0)
            {
                _db.SaveData(dataStore);
            }

            return Ok(nutricionista);
        }

        // Inicio de sesión de un nutricionista
        [HttpPost("login")]
        public ActionResult<Nutricionista> Login([FromBody] Nutricionista nutricionistaLogin)
        {
            var dataStore = _db.LoadData();

            // Buscar nutricionista por email y password
            var nutricionista = dataStore.Nutricionistas.FirstOrDefault(n => n.Email == nutricionistaLogin.Email && n.Password == nutricionistaLogin.Password);

            if (nutricionista == null)
            {
                return Unauthorized("Credenciales incorrectas"); // Retorna 401 si no coincide
            }

            return Ok(nutricionista); // Retorna 200 con la información del nutricionista si coincide
        }
         [HttpGet("verificarEmail")]
        public ActionResult<List<Nutricionista>> verificarEmail(string email)
        {
            var dataStore = _db.LoadData();
            var nutricionistas = dataStore.Nutricionistas.Where(p => p.Email == email).ToList();

            if (!nutricionistas.Any())
            {
                return new List<Nutricionista>(); // Retorna una lista vacía si no se encuentra el paciente
            }

            return nutricionistas;  // Retorna la lista de nutricionistas si hay coincidencias
        }
    }
}
