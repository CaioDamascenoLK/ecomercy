USE api_crud;

CREATE TABLE jukastore_produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    quantidade INT NOT NULL,
    data_cadastro DATE
);

SELECT * FROM jukastore_produtos;
