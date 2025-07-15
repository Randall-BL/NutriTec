using Microsoft.AspNetCore.Mvc;
using JsonDatabaseAPI.Models;
using System.Collections.Generic;

namespace JsonDatabaseAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductosController : ControllerBase
    {
        private readonly JsonDatabaseService _db;

        public ProductosController()
        {
            string currentDirectory = AppDomain.CurrentDomain.BaseDirectory;
            string jsonFilePath = Path.Combine(currentDirectory, "datastore.json");
            _db = new JsonDatabaseService(jsonFilePath);
        }

        [HttpGet]
        public ActionResult<List<Producto>> Get()
        {
            var dataStore = _db.LoadData();
            return dataStore.Productos;
        }

        [HttpGet("{id}")]
        public ActionResult<Producto> Get(int id)
        {
            var dataStore = _db.LoadData();
            var producto = dataStore.Productos.Find(p => p.Id == id);
            if (producto == null)
            {
                return NotFound();
            }
            return producto;
        }

        [HttpPost]
        public ActionResult<Producto> Post([FromBody] Producto nuevoProducto)
        {
            var dataStore = _db.LoadData();
            nuevoProducto.Id = dataStore.Productos.Count + 1;
            dataStore.Productos.Add(nuevoProducto);
            _db.SaveData(dataStore);
            return CreatedAtAction(nameof(Get), new { id = nuevoProducto.Id }, nuevoProducto);
        }
    }
}
