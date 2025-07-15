using Microsoft.AspNetCore.Mvc;
using JsonDatabaseAPI.Models;
using System.Collections.Generic;

namespace JsonDatabaseAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly JsonDatabaseService _db;

        public UsuariosController()
        {
            string currentDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string jsonFilePath = Path.Combine(currentDirectory, "datastore.json");
            _db = new JsonDatabaseService(jsonFilePath);
        }

        [HttpGet]
        public ActionResult<List<Usuario>> Get()
        {
            var dataStore = _db.LoadData();
            return dataStore.Usuarios;
        }

        [HttpGet("{id}")]
        public ActionResult<Usuario> Get(int id)
        {
            var dataStore = _db.LoadData();
            var usuario = dataStore.Usuarios.Find(u => u.Id == id);
            if (usuario == null)
            {
                return NotFound();
            }
            return usuario;
        }

        [HttpPost]
        public ActionResult<Usuario> Post([FromBody] Usuario nuevoUsuario)
        {
            var dataStore = _db.LoadData();
            nuevoUsuario.Id = dataStore.Usuarios.Count + 1;
            dataStore.Usuarios.Add(nuevoUsuario);
            _db.SaveData(dataStore);
            return CreatedAtAction(nameof(Get), new { id = nuevoUsuario.Id }, nuevoUsuario);
        }
    }
}
