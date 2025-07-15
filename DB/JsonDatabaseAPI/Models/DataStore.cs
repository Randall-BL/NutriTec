using System.Collections.Generic;

namespace JsonDatabaseAPI.Models
{
    public class DataStore
    {
        public List<Usuario> Usuarios { get; set; } = new List<Usuario>();
        public List<Nutricionista> Nutricionistas { get; set; } = new List<Nutricionista>();
        public List<Paciente> Pacientes { get; set; } = new List<Paciente>();
        public List<Producto> Productos { get; set; } = new List<Producto>();
        public List<Administrador> Administradores { get; set; } = new List<Administrador>();
    }
}
