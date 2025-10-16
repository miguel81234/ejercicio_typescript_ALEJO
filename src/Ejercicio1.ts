class Publicacion {
  titulo: string;
  autor: string;
  anio: number;
  disponible: boolean;
  constructor(titulo: string, autor: string, anio: number, disponible = true) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.disponible = disponible;
  }
  mostrarInfo(): string {
    return `${this.titulo} - ${this.autor} (${this.anio}) | Disponible: ${this.disponible ? "Sí" : "No"}`;
  }
  prestar(): void {
    this.disponible = false;
  }
  devolver(): void {
    this.disponible = true;
  }
}

class Libro extends Publicacion {
  paginas: number;
  genero: string;
  constructor(titulo: string, autor: string, anio: number, paginas: number, genero: string, disponible = true) {
    super(titulo, autor, anio, disponible);
    this.paginas = paginas;
    this.genero = genero;
  }
  mostrarInfo(): string {
    return `Libro: "${this.titulo}" - ${this.autor} (${this.anio}) | Género: ${this.genero} | Disponible: ${this.disponible ? "Sí" : "No"}`;
  }
}

class Revista extends Publicacion {
  numeroEdicion: number;
  mesPublicacion: string;
  constructor(titulo: string, autor: string, anio: number, numeroEdicion: number, mesPublicacion: string, disponible = true) {
    super(titulo, autor, anio, disponible);
    this.numeroEdicion = numeroEdicion;
    this.mesPublicacion = mesPublicacion;
  }
  mostrarInfo(): string {
    return `Revista: "${this.titulo}" - ${this.autor} (${this.anio}) | Edición ${this.numeroEdicion} - Mes: ${this.mesPublicacion} | Disponible: ${this.disponible ? "Sí" : "No"}`;
  }
}

interface Usuario {
  nombre: string;
  id: number;
  mostrarHistorial(): void;
}

class Lector implements Usuario {
  nombre: string;
  id: number;
  prestamos: Publicacion[];
  constructor(nombre: string, id: number) {
    this.nombre = nombre;
    this.id = id;
    this.prestamos = [];
  }
  prestarPublicacion(pub: Publicacion): void {
    if (pub.disponible) {
      pub.prestar();
      this.prestamos.push(pub);
      console.log(`${this.nombre} prestó: ${pub.titulo}`);
    } else {
      console.log(`Intentó prestar "${pub.titulo}", pero no está disponible.`);
    }
  }
  devolverPublicacion(pub: Publicacion): void {
    const index = this.prestamos.findIndex(p => p === pub);
    if (index === -1) {
      throw new Error(`La publicación "${pub.titulo}" no fue prestada por ${this.nombre}.`);
    }
    pub.devolver();
    this.prestamos.splice(index, 1);
    console.log(`${this.nombre} devolvió: ${pub.titulo}`);
  }
  mostrarHistorial(): void {
    if (this.prestamos.length === 0) {
      console.log(`Lector: ${this.nombre}\n  Prestó: (ninguna)`);
      return;
    }
    const titulos = this.prestamos.map(p => p.titulo).join(", ");
    console.log(`Lector: ${this.nombre}\n  Prestó: ${titulos}`);
  }
}

class Biblioteca {
  publicaciones: Publicacion[];
  lectores: Lector[];
  constructor() {
    this.publicaciones = [];
    this.lectores = [];
  }
  agregarPublicacion(pub: Publicacion): void {
    this.publicaciones.push(pub);
  }
  agregarLector(lector: Lector): void {
    this.lectores.push(lector);
  }
  buscarPorTitulo(titulo: string): Publicacion | undefined {
    return this.publicaciones.find(p => p.titulo.toLowerCase() === titulo.toLowerCase());
  }
  mostrarTodasPublicaciones(): void {
    this.publicaciones.forEach(p => console.log(p.mostrarInfo()));
  }
  mostrarTodosLectores(): void {
    this.lectores.forEach(l => l.mostrarHistorial());
  }
}

const biblioteca = new Biblioteca();

const libro1 = new Libro("El Hobbit", "J.R.R. Tolkien", 1937, 310, "Fantasía");
const libro2 = new Libro("Cien Años de Soledad", "Gabriel García Márquez", 1967, 417, "Realismo mágico");
const revista1 = new Revista("National Geographic", "Varios", 2024, 320, "Octubre");

biblioteca.agregarPublicacion(libro1);
biblioteca.agregarPublicacion(libro2);
biblioteca.agregarPublicacion(revista1);

const lector1 = new Lector("Ana", 1);
const lector2 = new Lector("Luis", 2);

biblioteca.agregarLector(lector1);
biblioteca.agregarLector(lector2);

lector1.prestarPublicacion(libro1);
lector1.prestarPublicacion(revista1);

lector2.prestarPublicacion(libro1);

console.log("");

biblioteca.mostrarTodasPublicaciones();

console.log("");

biblioteca.mostrarTodosLectores();

console.log("");

try {
  lector2.devolverPublicacion(libro1);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Lector: ${lector2.nombre}\n  ${error.message}`);
  }
}

try {
  lector1.devolverPublicacion(libro1);
  lector1.devolverPublicacion(revista1);
} catch (error) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}

console.log("");

biblioteca.mostrarTodasPublicaciones();

console.log("");

biblioteca.mostrarTodosLectores();
