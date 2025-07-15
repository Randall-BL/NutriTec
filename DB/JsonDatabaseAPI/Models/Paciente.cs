namespace JsonDatabaseAPI.Models
{
    public class Paciente
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Apellidos { get; set; }
        public int Edad { get; set; }
        public DateTime FechaNacimiento { get; set; }
        public decimal Peso { get; set; }
        public decimal Imc { get; set; }
        public string Pais { get; set; }
        public decimal PesoActual { get; set; }
        public decimal Cintura { get; set; }
        public decimal Cuello { get; set; }
        public decimal Caderas { get; set; }
        public decimal MusculoPorcentaje { get; set; }
        public decimal GrasaPorcentaje { get; set; }
        public int ConsumoCaloriasDiarias { get; set; }
        
        // Nuevos campos para inicio de sesión
        public string Email { get; set; }
        public string Password { get; set; }
    }
}
