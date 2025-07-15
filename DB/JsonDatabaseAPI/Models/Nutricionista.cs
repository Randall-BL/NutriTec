public class Nutricionista
{
    public int Id { get; set; }
    public string Cedula { get; set; }
    public string Nombre { get; set; }
    public string Apellidos { get; set; }
    public string CodigoNutricionista { get; set; }
    public int? Edad { get; set; }
    public DateTime FechaNacimiento { get; set; }
    public double? Peso { get; set; }
    public double? Imc { get; set; }
    public string Direccion { get; set; }
    public string Foto { get; set; }
    public string TarjetaCredito { get; set; }
    public string TipoCobro { get; set; }
    public string Email { get; set; }
    public string Password { get; set; }

    // Agrega esta propiedad si no está presente
    public List<int> PacienteIds { get; set; } = new List<int>();
}
