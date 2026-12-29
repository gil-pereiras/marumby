-- Marumby Montanhismo: esquema inicial (MySQL 8 / MariaDB 10.6+)
SET NAMES utf8mb4;

CREATE TABLE usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  papel ENUM('administrador', 'editor') NOT NULL DEFAULT 'editor',
  ativo BOOLEAN NOT NULL DEFAULT TRUE,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE midias (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  arquivo VARCHAR(255) NOT NULL UNIQUE,
  texto_alternativo VARCHAR(255) NOT NULL,
  credito VARCHAR(160) NOT NULL,
  largura SMALLINT UNSIGNED NOT NULL,
  altura SMALLINT UNSIGNED NOT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE atividades (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  titulo VARCHAR(160) NOT NULL,
  tema VARCHAR(80) NOT NULL,
  perfis JSON NOT NULL,
  formato ENUM('dia', 'curso', 'expedicao', 'palestra') NOT NULL,
  resumo VARCHAR(300) NOT NULL,
  duracao VARCHAR(120) NOT NULL,
  datas VARCHAR(160),
  local VARCHAR(200),
  vagas VARCHAR(120),
  equipe VARCHAR(160),
  conteudo JSON NOT NULL,
  inclui JSON NOT NULL,
  nao_inclui JSON NOT NULL,
  corpo MEDIUMTEXT NOT NULL,
  foto_id INT UNSIGNED NOT NULL,
  foco VARCHAR(20) NOT NULL DEFAULT '50% 50%',
  ordem SMALLINT NOT NULL DEFAULT 0,
  FOREIGN KEY (foto_id) REFERENCES midias (id)
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE turmas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  atividade_id INT UNSIGNED,
  titulo VARCHAR(160) NOT NULL,
  inicio DATE NOT NULL,
  fim DATE,
  horario VARCHAR(160),
  local VARCHAR(200) NOT NULL,
  vagas_total SMALLINT UNSIGNED,
  situacao ENUM('aberta', 'ultimas-vagas', 'lotada', 'cancelada') NOT NULL DEFAULT 'aberta',
  INDEX (inicio),
  CONSTRAINT turma_periodo CHECK (fim IS NULL OR fim >= inicio),
  FOREIGN KEY (atividade_id) REFERENCES atividades (id) ON DELETE SET NULL
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL UNIQUE,
  titulo VARCHAR(200) NOT NULL,
  titulo_completo VARCHAR(300), -- alto da página, quando é maior que o da lista
  resumo VARCHAR(300) NOT NULL,
  categoria VARCHAR(80) NOT NULL,
  autor VARCHAR(160) NOT NULL,
  corpo MEDIUMTEXT NOT NULL,
  foto_id INT UNSIGNED NOT NULL,
  situacao ENUM('rascunho', 'publicado') NOT NULL DEFAULT 'rascunho',
  publicado_em DATE,
  ordem SMALLINT NOT NULL DEFAULT 0, -- 0 vem primeiro, do mais novo para o mais antigo
  criado_por INT UNSIGNED,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX (situacao, publicado_em),
  FOREIGN KEY (foto_id) REFERENCES midias (id),
  FOREIGN KEY (criado_por) REFERENCES usuarios (id) ON DELETE SET NULL
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE fotos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  midia_id INT UNSIGNED NOT NULL,
  legenda VARCHAR(255) NOT NULL,
  categoria ENUM('Montanhas', 'Escalada', 'Expedições', 'Cursos e resgate', 'Natureza e vivências') NOT NULL,
  ordem SMALLINT NOT NULL DEFAULT 0,
  INDEX (categoria, ordem),
  FOREIGN KEY (midia_id) REFERENCES midias (id)
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE equipe (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(160) NOT NULL,
  papel VARCHAR(160) NOT NULL,
  resumo TEXT NOT NULL,
  foto_id INT UNSIGNED,
  ordem SMALLINT NOT NULL DEFAULT 0,
  FOREIGN KEY (foto_id) REFERENCES midias (id) ON DELETE SET NULL
) DEFAULT CHARSET = utf8mb4;

CREATE TABLE marcos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ano SMALLINT UNSIGNED NOT NULL,
  titulo VARCHAR(160) NOT NULL,
  texto TEXT NOT NULL,
  tipo ENUM('Escola', 'Expedições', 'Conservação e resgate') NOT NULL,
  INDEX (ano)
) DEFAULT CHARSET = utf8mb4;
