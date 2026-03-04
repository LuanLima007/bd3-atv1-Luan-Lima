//Criação
const database = "BD3-NoSQL-AtlasMongoDB";
const collection = "bd3-nosql-atv1";

use(database);

db.createCollection(collection);

//Inserts
db["bd3-nosql-atv1"].insertMany(
    [
        {
            "cod_aluno": 1,
            "cod_turma": 1,
            "nome": "Carlos Vinicius",
            "cpf": "84736291504",
            "rg": "482736159",
            "telefone_aluno": "11987654321",
            "telefone_responsavel": "11991234567",
            "email": "carlos.vinicius01@gmail.com",
            "data_nascimento": "2004-03-15"
        },
        {
            "cod_aluno": 2,
            "cod_turma": 1,
            "nome": "Marta Costa",
            "cpf": "59384726109",
            "rg": "593847261",
            "telefone_aluno": "11983456789",
            "telefone_responsavel": "11992345678",
            "email": "marta.costa02@gmail.com",
            "data_nascimento": "2003-07-22"
        },
        {
            "cod_aluno": 3,
            "cod_turma": 1,
            "nome": "Gabriel Jesus",
            "cpf": "76295148320",
            "rg": "762951483",
            "telefone_aluno": "11984561234",
            "telefone_responsavel": "11993456789",
            "email": "gabriel.jesus03@gmail.com",
            "data_nascimento": "2005-11-09"
        },
        {
            "cod_aluno": 4,
            "cod_turma": 1,
            "nome": "Ana Beatriz Lima Santos",
            "cpf": "91827364550",
            "rg": "918273645",
            "telefone_aluno": "11985672345",
            "telefone_responsavel": "11994567890",
            "email": "ana.santos04@gmail.com",
            "data_nascimento": "2004-05-30"
        },
        {
            "cod_aluno": 5,
            "cod_turma": 1,
            "nome": "Rafael Leão",
            "cpf": "38475619283",
            "rg": "384756192",
            "telefone_aluno": "11986783456",
            "telefone_responsavel": "11995678901",
            "email": "rafael.leao05@gmail.com",
            "data_nascimento": "2002-09-18"
        },
        {
            "cod_aluno": 6,
            "cod_turma": 1,
            "nome": "Isabela Rocha Carvalho",
            "cpf": "65748392014",
            "rg": "657483920",
            "telefone_aluno": "11987894567",
            "telefone_responsavel": "11996789012",
            "email": "isabela.carvalho06@gmail.com",
            "data_nascimento": "2003-12-03"
        },
        {
            "cod_aluno": 7,
            "cod_turma": 1,
            "nome": "Pedro Augusto Ribeiro",
            "cpf": "20938475611",
            "rg": "209384756",
            "telefone_aluno": "11988905678",
            "telefone_responsavel": "11997890123",
            "email": "pedro.ribeiro07@gmail.com",
            "data_nascimento": "2005-01-27"
        },
        {
            "cod_aluno": 8,
            "cod_turma": 1,
            "nome": "Camila Fernandes Barros",
            "cpf": "74839261577",
            "rg": "748392615",
            "telefone_aluno": "11989016789",
            "telefone_responsavel": "11998901234",
            "email": "camila.barros08@gmail.com",
            "data_nascimento": "2004-08-14"
        },
        {
            "cod_aluno": 9,
            "cod_turma": 1,
            "nome": "Julio César Nogueira",
            "cpf": "83647291065",
            "rg": "836472910",
            "telefone_aluno": "11990127890",
            "telefone_responsavel": "11999012345",
            "email": "julio.nogueira09@gmail.com",
            "data_nascimento": "2002-04-11"
        },
        {
            "cod_aluno": 10,
            "cod_turma": 1,
            "nome": "Juliana Vitória Teixeira",
            "cpf": "47582936102",
            "rg": "475829361",
            "telefone_aluno": "11991238901",
            "telefone_responsavel": "11999123456",
            "email": "juliana.teixeira10@gmail.com",
            "data_nascimento": "2003-10-25"
        }
    ]
)