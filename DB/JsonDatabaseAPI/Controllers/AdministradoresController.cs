using Microsoft.AspNetCore.Mvc;
using JsonDatabaseAPI.Models;
using System.Collections.Generic;

namespace JsonDatabaseAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AdministradoresController : ControllerBase
    {
        private readonly JsonDatabaseService _db;

        public AdministradoresController()
        {
            string currentDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string jsonFilePath = Path.Combine(currentDirectory, "datastore.json");
            _db = new JsonDatabaseService(jsonFilePath);
        }

        [HttpGet]
        public ActionResult<List<Administrador>> Get()
        {
            var dataStore = _db.LoadData();
            return dataStore.Administradores;
        }

        [HttpGet("{id}")]
        public ActionResult<Administrador> Get(int id)
        {
            var dataStore = _db.LoadData();
            var administrador = dataStore.Administradores.Find(a => a.Id == id);
            if (administrador == null)
            {
                return NotFound();
            }
            return administrador;
        }

        [HttpPost]
        public ActionResult<Administrador> Post([FromBody] Administrador nuevoAdministrador)
        {
            var dataStore = _db.LoadData();
            nuevoAdministrador.Id = dataStore.Administradores.Count + 1;
            dataStore.Administradores.Add(nuevoAdministrador);
            _db.SaveData(dataStore);
            return CreatedAtAction(nameof(Get), new { id = nuevoAdministrador.Id }, nuevoAdministrador);
        }
    }
}
