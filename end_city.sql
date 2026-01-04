-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Tempo de geração: 04/01/2026 às 04:36
-- Versão do servidor: 10.4.32-MariaDB
-- Versão do PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Banco de dados: `end_city`
--

-- --------------------------------------------------------

--
-- Estrutura para tabela `areas`
--

DROP TABLE IF EXISTS `areas`;
CREATE TABLE `areas` (
  `id` int(11) NOT NULL,
  `nome` varchar(80) NOT NULL,
  `investimento_total` decimal(15,2) NOT NULL DEFAULT 0.00,
  `arrecadacao_total` decimal(15,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `areas`
--

INSERT INTO `areas` (`id`, `nome`, `investimento_total`, `arrecadacao_total`) VALUES
(1, 'Saúde', 8500000.00, 2400000.00),
(2, 'Educação', 7200000.00, 900000.00),
(3, 'Segurança', 6100000.00, 500000.00),
(4, 'Produção de Alimentos', 5400000.00, 1800000.00),
(5, 'Energia', 9000000.00, 2600000.00),
(6, 'Transporte', 4700000.00, 1200000.00),
(7, 'Comércio e Serviços', 6500000.00, 3200000.00),
(8, 'Moradia', 3800100.00, 400000.00),
(9, 'Meio Ambiente e Limpeza', 4200000.00, 700000.00),
(10, 'Tecnologia e Governança', 5600000.00, 1100000.00),
(11, 'Lazer e Comunicação', 3000500.00, 800000.00);

-- --------------------------------------------------------

--
-- Estrutura para tabela `estruturas`
--

DROP TABLE IF EXISTS `estruturas`;
CREATE TABLE `estruturas` (
  `id` int(11) NOT NULL,
  `nome` varchar(120) NOT NULL,
  `area_id` int(11) NOT NULL,
  `investimento` decimal(15,2) NOT NULL DEFAULT 0.00,
  `arrecadacao` decimal(15,2) NOT NULL DEFAULT 0.00,
  `funcionarios` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `estruturas`
--

INSERT INTO `estruturas` (`id`, `nome`, `area_id`, `investimento`, `arrecadacao`, `funcionarios`) VALUES
(1, 'Hospital', 1, 3800000.00, 400000.00, 220),
(2, 'Farmácia', 1, 1200000.00, 900000.00, 40),
(3, 'Indústria Farmacêutica', 1, 3500000.00, 1100000.00, 160),
(4, 'Escola', 2, 2400000.00, 100000.00, 120),
(5, 'Universidade', 2, 3800000.00, 150000.00, 240),
(6, 'Biblioteca Pública', 2, 1000000.00, 50000.00, 35),
(7, 'Delegacia', 3, 2200000.00, 60000.00, 140),
(8, 'Bombeiros', 3, 2100000.00, 50000.00, 110),
(9, 'Central de Monitoramento', 3, 900000.00, 40000.00, 60),
(10, 'Central 24h', 3, 600000.00, 30000.00, 45),
(11, 'Defesa Civil', 3, 400000.00, 20000.00, 30),
(12, 'Fazenda Agrícola', 4, 1600000.00, 500000.00, 90),
(13, 'Fazenda Pecuária', 4, 1400000.00, 450000.00, 70),
(14, 'Indústria Alimentícia', 4, 1700000.00, 600000.00, 130),
(15, 'Mercado', 4, 700000.00, 250000.00, 80),
(16, 'Usina Hidráulica', 5, 3000000.00, 700000.00, 90),
(17, 'Usina Eólica', 5, 2200000.00, 600000.00, 70),
(18, 'Usina Solar', 5, 2500000.00, 800000.00, 75),
(19, 'Energia Cinética', 5, 1300000.00, 500000.00, 60),
(20, 'Terminal Urbano', 6, 1600000.00, 450000.00, 110),
(21, 'Oficina Mecânica', 6, 900000.00, 300000.00, 55),
(22, 'Posto Elétrico', 6, 600000.00, 120000.00, 25),
(23, 'Base de Caminhoneiros', 6, 900000.00, 250000.00, 70),
(24, 'Aeroporto', 6, 1700000.00, 350000.00, 95),
(25, 'Centro Comercial', 7, 1900000.00, 900000.00, 180),
(26, 'Restaurante', 7, 600000.00, 500000.00, 45),
(27, 'Banco BankEnd', 7, 2500000.00, 1300000.00, 120),
(28, 'Correios', 7, 800000.00, 400000.00, 50),
(29, 'Construtora', 8, 1200000.00, 150000.00, 140),
(30, 'Residências', 8, 2600000.00, 250000.00, 0),
(31, 'Distribuidora de Água Potável', 9, 1600000.00, 120000.00, 60),
(32, 'Limpeza Pública', 9, 1600000.00, 200000.00, 120),
(33, 'Distribuidora de Energia', 9, 1000000.00, 380000.00, 80),
(34, 'Cartório', 10, 800000.00, 200000.00, 40),
(35, 'Prefeitura', 10, 1600000.00, 100000.00, 90),
(36, 'Centro de Inovação', 10, 1400000.00, 250000.00, 110),
(37, 'Provedora de Internet', 10, 900000.00, 300000.00, 35),
(38, 'Datacenter', 10, 900000.00, 250000.00, 45),
(39, 'Praça', 11, 400000.00, 50000.00, 25),
(40, 'Shopping', 11, 1000000.00, 400000.00, 160),
(41, 'Academia', 11, 450000.00, 220000.00, 30),
(42, 'Estádio', 11, 800000.00, 100000.00, 85),
(43, 'Cachoeira', 11, 150000.00, 20000.00, 10),
(44, 'Área de Pesca', 11, 200000.00, 60000.00, 12),
(45, 'Rádio e Jornalismo', 11, 0.00, 150000.00, 22);

-- --------------------------------------------------------

--
-- Estrutura para tabela `moradores`
--

DROP TABLE IF EXISTS `moradores`;
CREATE TABLE `moradores` (
  `id` int(11) NOT NULL,
  `nome` varchar(120) NOT NULL,
  `cpf` varchar(14) NOT NULL,
  `idade` int(11) NOT NULL,
  `patrimonio` decimal(15,2) NOT NULL DEFAULT 0.00,
  `estrutura_id` int(11) DEFAULT NULL,
  `salario` decimal(12,2) NOT NULL DEFAULT 0.00,
  `saldo` decimal(12,2) NOT NULL DEFAULT 0.00,
  `cargo` varchar(80) NOT NULL DEFAULT '',
  `residencia` varchar(120) NOT NULL DEFAULT ''
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `moradores`
--

INSERT INTO `moradores` (`id`, `nome`, `cpf`, `idade`, `patrimonio`, `estrutura_id`, `salario`, `saldo`, `cargo`, `residencia`) VALUES
(1, 'Prefeitura de End City', '000.000.000-00', 0, 150000000.00, 35, 0.00, 80000752.50, '', 'Prefeitura - Praça Central, 1'),
(2, 'Marcos Azevedo', '101.000.000-01', 46, 210000.00, 1, 10500.00, 24000.00, 'Médico', 'Rua do Lago, 101'),
(3, 'Helena Costa', '101.000.000-02', 39, 195000.00, 1, 9800.00, 18500.00, 'Médico', 'Av. Central (Principal), 55'),
(4, 'Paulo Duarte', '101.000.000-03', 44, 228000.00, 1, 11400.00, 26000.00, 'Médico Sênior', 'Av. Central (Principal), 120'),
(5, 'Juliana Ribeiro', '101.000.000-04', 35, 168000.00, 1, 8400.00, 16000.00, 'Médico Residente', 'Av. da Integração, 18'),
(6, 'Camila Rocha', '101.000.000-05', 31, 108000.00, 1, 5400.00, 9800.00, 'Técnico de Enfermagem', 'Av. da Integração, 90'),
(7, 'Joao Carvalho', '101.000.000-06', 33, 115000.00, 1, 5750.00, 11000.00, 'Enfermeiro', 'Rua das Palmeiras, 7'),
(8, 'Larissa Menezes', '101.000.000-07', 28, 96000.00, 1, 4800.00, 9200.00, 'Técnico de Enfermagem', 'Rua das Palmeiras, 44'),
(9, 'Renan Silva', '101.000.000-08', 26, 72000.00, 1, 3600.00, 6500.00, 'Recepcionista', 'Rua do Lago, 12'),
(10, 'Amanda Torres', '101.000.000-09', 29, 84000.00, 1, 4200.00, 7800.00, 'Técnico de Enfermagem', 'Rua do Lago, 101'),
(11, 'Bianca Andrade', '101.000.000-10', 24, 54000.00, 1, 2700.00, 5200.00, 'Auxiliar de Serviços Gerais', 'Rua Peixeira, 90'),
(12, 'Rafael Nunes', '101.000.000-11', 37, 132000.00, 2, 6600.00, 13500.00, 'Farmacêutico Responsável', 'Rua Peixeira, 152'),
(13, 'Carla Martins', '101.000.000-12', 30, 98000.00, 2, 4900.00, 9200.00, 'Farmacêutico', 'Rua do Mercado, 5'),
(14, 'Thiago Almeida', '101.000.000-13', 27, 76000.00, 2, 3800.00, 7200.00, 'Balconista', 'Rua do Mercado, 63'),
(15, 'Beatriz Lima', '101.000.000-14', 25, 69000.00, 2, 3450.00, 6100.00, 'Estoquista', 'Rua do Estádio, 20'),
(16, 'Daniel Souza', '101.000.000-15', 34, 158000.00, 3, 7900.00, 14500.00, 'Químico', 'Rua do Estádio, 88'),
(17, 'Fernanda Lopes', '101.000.000-16', 32, 144000.00, 3, 7200.00, 13800.00, 'Químico', 'Av. Central (Principal), 10'),
(18, 'Gustavo Rocha', '101.000.000-17', 29, 112000.00, 3, 5600.00, 10500.00, 'Técnico de Laboratório', 'Av. Central (Principal), 55'),
(19, 'Vanessa Prado', '101.000.000-18', 28, 126000.00, 3, 6300.00, 12000.00, 'Técnico de Laboratório', 'Av. Central (Principal), 120'),
(20, 'Ricardo Menezes', '102.000.000-01', 41, 162000.00, 4, 5400.00, 9900.00, 'Professor', 'Av. da Integração, 18'),
(21, 'Patricia Gomes', '102.000.000-02', 36, 138000.00, 4, 4600.00, 8800.00, 'Professor', 'Av. da Integração, 90'),
(22, 'Lucas Ferreira', '102.000.000-03', 29, 108000.00, 4, 3600.00, 6900.00, 'Pedagogo', 'Rua das Palmeiras, 7'),
(23, 'Mariana Costa', '102.000.000-04', 33, 126000.00, 4, 4200.00, 8200.00, 'Pedagogo', 'Rua das Palmeiras, 44'),
(24, 'Sofia Almeida', '102.000.000-05', 27, 93000.00, 4, 3100.00, 6000.00, 'Assistente Escolar', 'Rua do Lago, 12'),
(25, 'Eduardo Pires', '102.000.000-06', 45, 210000.00, 5, 10500.00, 21000.00, 'Professor Titular', 'Rua do Lago, 101'),
(26, 'Clara Nogueira', '102.000.000-07', 38, 186000.00, 5, 9300.00, 18000.00, 'Professor', 'Rua Peixeira, 90'),
(27, 'Bruno Araujo', '102.000.000-08', 34, 156000.00, 5, 7800.00, 15000.00, 'Pesquisador', 'Rua Peixeira, 152'),
(28, 'Aline Santos', '102.000.000-09', 31, 144000.00, 5, 7200.00, 13200.00, 'Pesquisador', 'Rua do Mercado, 5'),
(29, 'Diego Ribeiro', '102.000.000-10', 28, 120000.00, 5, 6000.00, 11200.00, 'Coordenador de Curso', 'Rua do Mercado, 63'),
(30, 'Isabela Moura', '102.000.000-11', 26, 87000.00, 6, 2900.00, 5200.00, 'Atendente', 'Rua do Estádio, 20'),
(31, 'Gabriel Farias', '102.000.000-12', 30, 99000.00, 6, 3300.00, 6400.00, 'Bibliotecário', 'Rua do Estádio, 88'),
(32, 'Nathalia Campos', '102.000.000-13', 25, 81000.00, 6, 2700.00, 5100.00, 'Atendente', 'Av. Central (Principal), 10'),
(33, 'Henrique Barros', '103.000.000-01', 39, 168000.00, 7, 6000.00, 11200.00, 'Investigador', 'Av. Central (Principal), 55'),
(34, 'Tatiane Freitas', '103.000.000-02', 33, 0.00, 7, 6500.00, 50000.00, 'Delegada', 'Rua Peixeira, 90'),
(35, 'Rodrigo Santana', '103.000.000-03', 29, 126000.00, 7, 4500.00, 8200.00, 'Policial', 'Av. Central (Principal), 120'),
(36, 'Julio Cesar', '103.000.000-04', 41, 180000.00, 7, 6400.00, 12000.00, 'Investigador', 'Av. da Integração, 18'),
(37, 'Marcio Pinto', '103.000.000-05', 36, 156000.00, 8, 5200.00, 9800.00, 'Bombeiro', 'Av. da Integração, 90'),
(38, 'Leticia Ribeiro', '103.000.000-06', 28, 132000.00, 8, 4400.00, 8200.00, 'Motorista/Operador', 'Rua das Palmeiras, 7'),
(39, 'Alexandre Moraes', '103.000.000-07', 33, 144000.00, 8, 4800.00, 8760.00, 'Bombeiro', 'Rua das Palmeiras, 44'),
(40, 'Cintia Alves', '103.000.000-08', 27, 117000.00, 9, 3900.00, 7400.00, 'Assistente', 'Rua do Lago, 12'),
(41, 'Paulo Henrique', '103.000.000-09', 31, 126000.00, 9, 4200.00, 7900.00, 'Operador de Monitoramento', 'Rua do Lago, 101'),
(42, 'Bruna Oliveira', '103.000.000-10', 26, 99000.00, 10, 3300.00, 6100.00, 'Telefonista', 'Rua Peixeira, 90'),
(43, 'Ramon Silva', '103.000.000-11', 29, 105000.00, 10, 3500.00, 6400.00, 'Telefonista', 'Rua Peixeira, 152'),
(44, 'Sergio Lopes', '103.000.000-12', 44, 138000.00, 11, 4600.00, 8600.00, 'Engenheiro', 'Rua do Mercado, 5'),
(45, 'Joana Barbosa', '104.000.000-01', 34, 120000.00, 12, 4000.00, 7600.00, 'Tratorista', 'Rua do Mercado, 63'),
(46, 'Vitor Prado', '104.000.000-02', 28, 99000.00, 12, 3300.00, 6300.00, 'Fazendeiro', 'Rua do Estádio, 20'),
(47, 'Mateus Goncalves', '104.000.000-03', 37, 138000.00, 12, 4600.00, 9000.00, 'Engenheiro Agrônomo', 'Rua do Estádio, 88'),
(48, 'Marina Teixeira', '104.000.000-04', 26, 93000.00, 13, 3100.00, 5900.00, 'Tratador', 'Av. Central (Principal), 10'),
(49, 'Caio Nascimento', '104.000.000-05', 31, 108000.00, 13, 3600.00, 6900.00, 'Tratador', 'Av. Central (Principal), 10'),
(50, 'Rafaela Dias', '104.000.000-06', 29, 114000.00, 13, 3800.00, 7200.00, 'Veterinário', 'Rua do Lago, 101'),
(52, 'Brenda Souza', '104.000.000-08', 30, 126000.00, 14, 4200.00, 8200.00, 'Operador de Produção', 'Rua do Estádio, 88'),
(53, 'Igor Martins', '104.000.000-09', 27, 111000.00, 14, 3700.00, 7000.00, 'Embalador', 'Av. Central (Principal), 55'),
(54, 'Kelly Ramos', '104.000.000-10', 25, 96000.00, 15, 3200.00, 6100.00, 'Repositor', 'Av. Central (Principal), 120'),
(55, 'Anderson Lima', '104.000.000-11', 33, 114000.00, 15, 3800.00, 7400.00, 'Gerente', 'Av. da Integração, 18'),
(56, 'Felipe Siqueira', '105.000.000-01', 38, 234000.00, 16, 9000.00, 18500.00, 'Engenheiro', 'Av. da Integração, 90'),
(57, 'Ana Clara Nunes', '105.000.000-02', 34, 210000.00, 16, 8100.00, 16000.00, 'Supervisor de Operação', 'Rua das Palmeiras, 7'),
(58, 'Roberto Araujo', '105.000.000-03', 45, 252000.00, 17, 9700.00, 19500.00, 'Engenheiro', 'Rua das Palmeiras, 44'),
(59, 'Priscila Mendes', '105.000.000-04', 30, 192000.00, 17, 7400.00, 14800.00, 'Técnico Especialista', 'Rua do Lago, 12'),
(60, 'Diego Costa', '105.000.000-05', 36, 228000.00, 18, 8800.00, 17500.00, 'Engenheiro', 'Rua do Lago, 101'),
(61, 'Luana Vieira', '105.000.000-06', 29, 171000.00, 18, 6600.00, 13000.00, 'Técnico de Manutenção', 'Rua Peixeira, 90'),
(62, 'Carlos Eduardo', '105.000.000-07', 33, 198000.00, 19, 7600.00, 15000.00, 'Engenheiro', 'Rua Peixeira, 152'),
(63, 'Monique Souza', '105.000.000-08', 27, 156000.00, 19, 6000.00, 11200.00, 'Técnico', 'Rua do Mercado, 5'),
(64, 'Rogeria Santos', '106.000.000-01', 40, 138000.00, 20, 4600.00, 8800.00, 'Cobrador', 'Rua do Mercado, 63'),
(65, 'Leandro Costa', '106.000.000-02', 35, 147000.00, 20, 4900.00, 9200.00, 'Motorista', 'Rua do Estádio, 20'),
(66, 'Paulo Victor', '106.000.000-03', 28, 120000.00, 20, 4000.00, 7600.00, 'Atendente', 'Rua do Estádio, 88'),
(67, 'Marcos Vinicius', '106.000.000-04', 33, 126000.00, 21, 4200.00, 8000.00, 'Mecânico', 'Av. Central (Principal), 10'),
(68, 'Elisa Cardoso', '106.000.000-05', 26, 105000.00, 21, 3500.00, 6700.00, 'Eletricista Automotivo', 'Av. Central (Principal), 55'),
(69, 'Bruno Teixeira', '106.000.000-06', 31, 117000.00, 22, 3900.00, 7400.00, 'Técnico', 'Av. Central (Principal), 120'),
(70, 'Camila Araujo', '106.000.000-07', 29, 111000.00, 23, 3700.00, 7000.00, 'Ajudante de Logística', 'Av. da Integração, 18'),
(71, 'Rafael Pereira', '106.000.000-08', 37, 132000.00, 23, 4400.00, 8400.00, 'Motorista', 'Av. da Integração, 90'),
(72, 'Helio Martins', '106.000.000-09', 42, 171000.00, 24, 5700.00, 11000.00, 'Piloto', 'Rua das Palmeiras, 7'),
(73, 'Carolina Nunes', '106.000.000-10', 30, 156000.00, 24, 5200.00, 9800.00, 'Mecânico de Avião', 'Rua das Palmeiras, 44'),
(74, 'Mariana Silva', '107.000.000-01', 27, 99000.00, 25, 3300.00, 6200.00, 'Vendedor', 'Rua do Lago, 12'),
(75, 'Thiago Ramos', '107.000.000-02', 29, 105000.00, 25, 3500.00, 6500.00, 'Vendedor', 'Rua do Lago, 101'),
(76, 'Rita Fernandes', '107.000.000-03', 34, 117000.00, 25, 3900.00, 7300.00, 'Segurança', 'Rua Peixeira, 90'),
(77, 'Joao Pedro', '107.000.000-04', 25, 84000.00, 26, 2800.00, 5200.00, 'Garçom', 'Rua Peixeira, 152'),
(78, 'Carla Souza', '107.000.000-05', 28, 96000.00, 26, 3200.00, 6100.00, 'Cozinheiro', 'Rua do Mercado, 5'),
(79, 'Sergio Tanaka', '107.000.000-06', 41, 255000.00, 27, 8500.00, 16000.00, 'Gerente Geral', 'Rua do Mercado, 63'),
(80, 'Claudia Nogueira', '107.000.000-07', 38, 180000.00, 27, 6000.00, 11500.00, 'Supervisor', 'Rua do Estádio, 20'),
(81, 'Amanda Ribeiro', '107.000.000-08', 25, 96000.00, 27, 3200.00, 6200.00, 'Auxiliar Administrativo', 'Rua do Estádio, 88'),
(82, 'Bruno Santos', '107.000.000-09', 32, 114000.00, 28, 3800.00, 7400.00, 'Carteiro', 'Av. Central (Principal), 10'),
(84, 'Victor Almeida', '108.000.000-01', 29, 135000.00, 29, 4500.00, 9000.00, 'Eletricista', 'Av. Central (Principal), 55'),
(85, 'Pedro Henrique', '108.000.000-02', 36, 156000.00, 29, 5200.00, 9800.00, 'Engenheiro', 'Av. Central (Principal), 120'),
(86, 'Renata Lima', '108.000.000-03', 31, 126000.00, 29, 4200.00, 8200.00, 'Pedreiro', 'Av. da Integração, 18'),
(87, 'Andre Souza', '108.000.000-04', 27, 111000.00, 29, 3700.00, 7200.00, 'Ajudante de Obra', 'Av. da Integração, 90'),
(88, 'Luciana Prado', '108.000.000-05', 33, 132000.00, 29, 4400.00, 8400.00, 'Pedreiro', 'Rua das Palmeiras, 7'),
(89, 'Marcio Almeida', '109.000.000-01', 39, 171000.00, 31, 5700.00, 11200.00, 'Engenheiro Ambiental', 'Rua das Palmeiras, 44'),
(90, 'Patricia Nunes', '109.000.000-02', 34, 144000.00, 31, 4800.00, 9200.00, 'Técnico de Saneamento', 'Rua do Lago, 12'),
(91, 'Guilherme Silva', '109.000.000-03', 28, 120000.00, 32, 4000.00, 7600.00, 'Gari', 'Rua do Lago, 101'),
(92, 'Aline Rocha', '109.000.000-04', 30, 126000.00, 32, 4200.00, 8000.00, 'Operador', 'Rua Peixeira, 90'),
(93, 'Ricardo Barros', '109.000.000-05', 35, 138000.00, 33, 4600.00, 8800.00, 'Eletricista', 'Rua Peixeira, 152'),
(94, 'Fernanda Campos', '109.000.000-06', 27, 117000.00, 33, 3900.00, 7400.00, 'Técnico', 'Rua do Mercado, 5'),
(95, 'Sofia Oliveira', '110.000.000-01', 29, 252000.00, 34, 9700.00, 19000.00, 'Oficial do Cartório', 'Rua do Mercado, 63'),
(96, 'Daniel Martins', '110.000.000-02', 33, 228000.00, 34, 8800.00, 17500.00, 'Escrivão', 'Rua do Estádio, 20'),
(97, 'Eduardo Tanaka', '110.000.000-03', 46, 315000.00, 35, 14000.00, 26000.00, 'Secretário(a)', 'Rua do Estádio, 88'),
(98, 'Carolina Azevedo', '110.000.000-04', 37, 276000.00, 35, 12000.00, 23000.00, 'Secretário(a)', 'Av. Central (Principal), 10'),
(99, 'Felipe Rocha', '110.000.000-05', 31, 252000.00, 36, 10500.00, 20500.00, 'Engenheiro', 'Av. Central (Principal), 55'),
(100, 'Amanda Vieira', '110.000.000-06', 28, 210000.00, 36, 9000.00, 18000.00, 'Pesquisador', 'Av. Central (Principal), 120'),
(101, 'Lucas Pereira', '110.000.000-07', 30, 264000.00, 37, 11000.00, 21000.00, 'Engenheiro de Redes', 'Av. da Integração, 18'),
(102, 'Isabella Scott', '110.000.000-08', 27, 198000.00, 37, 8200.00, 15500.00, 'Técnico de Redes', 'Av. da Integração, 90'),
(103, 'Noah Williams', '110.000.000-09', 32, 240000.00, 38, 9800.00, 19000.00, 'Administrador de Sistemas', 'Rua das Palmeiras, 7'),
(104, 'Emma Johnson', '110.000.000-10', 26, 210000.00, 38, 8500.00, 16500.00, 'Analista de Infra', 'Rua das Palmeiras, 44'),
(105, 'Liam Brown', '110.000.000-11', 29, 228000.00, 36, 9200.00, 17800.00, 'Pesquisador', 'Rua do Lago, 12'),
(106, 'Olivia Davis', '110.000.000-12', 31, 258000.00, 38, 10500.00, 20500.00, 'Arquiteto de Sistemas', 'Rua do Lago, 101'),
(107, 'Mateus Fernandes', '111.000.000-01', 26, 93000.00, 40, 3100.00, 5900.00, 'Atendente', 'Rua Peixeira, 90'),
(108, 'Julia Costa', '111.000.000-02', 24, 84000.00, 40, 2800.00, 5300.00, 'Operador', 'Rua Peixeira, 152'),
(109, 'Bruno Almeida', '111.000.000-03', 30, 105000.00, 41, 3500.00, 6600.00, 'Instrutor', 'Rua do Mercado, 5'),
(110, 'Carla Ribeiro', '111.000.000-04', 28, 99000.00, 41, 3300.00, 6200.00, 'Professor', 'Rua do Mercado, 63'),
(111, 'Rafael Souza', '111.000.000-05', 36, 126000.00, 42, 4200.00, 8200.00, 'Organizador', 'Rua do Estádio, 20'),
(112, 'Mariana Lopes', '111.000.000-06', 27, 111000.00, 42, 3700.00, 7200.00, 'Segurança', 'Rua do Estádio, 88'),
(113, 'Tiago Martins', '111.000.000-07', 31, 120000.00, 39, 4000.00, 7600.00, 'Segurança', 'Av. Central (Principal), 10'),
(114, 'Beatriz Nunes', '111.000.000-08', 25, 96000.00, 39, 3200.00, 6100.00, 'Jardineiro', 'Av. Central (Principal), 55'),
(115, 'Arthur Taylor', '111.000.000-09', 29, 114000.00, 44, 3800.00, 7300.00, 'Cobrador', 'Av. Central (Principal), 120'),
(116, 'Chloe Wilson', '111.000.000-10', 27, 108000.00, 44, 3600.00, 6900.00, 'Vigia', 'Av. da Integração, 18'),
(117, 'Ethan Miller', '111.000.000-11', 33, 132000.00, 43, 4400.00, 8400.00, 'Vigia', 'Av. da Integração, 90'),
(118, 'Gracy Anderson', '111.000.000-12', 27, 126000.00, 45, 4200.00, 8000.00, 'Jornalista', 'Rua das Palmeiras, 7'),
(119, 'Hugo Calderano', '107.000.000-10', 30, 120000.00, 42, 10000.00, 27000.00, 'Administrador do Estádio', 'Rua das Palmeiras, 44'),
(120, 'Victor Hugo da Silva', '107.000.000-11', 24, 550000.00, 35, 35000.00, 125000.00, 'Prefeito(a)', 'Rua do Lago, 12'),
(121, 'Geisielly Karen da Silva', '107.000.000-12', 28, 50000.00, 32, 5000.00, 1000.00, 'Gestora Ambiental', 'Rua do Mercado, 63'),
(122, 'Rafael Medeiros', '111.000.000-13', 28, 30000.00, 30, 3300.00, 2000.00, 'Zelador', 'Av. Central (Principal), 55'),
(124, 'Abner Ferreira', '111.000.000-14', 28, 10000.00, 24, 5500.00, 5000.00, 'Caminhoneiro', 'Rua Peixeira, 152'),
(126, 'Junior Henrique', '111.000.000-15', 25, 2000.00, 25, 3500.00, 3000.00, 'Vigilante', 'Rua do Mercado, 5'),
(127, 'Endrick Junior', '111.000.000-16', 25, 51600.00, 28, 4500.00, 3200.00, 'Carteiro', 'Av. da Integração, 18');

-- --------------------------------------------------------

--
-- Estrutura para tabela `transacoes`
--

DROP TABLE IF EXISTS `transacoes`;
CREATE TABLE `transacoes` (
  `id` int(11) NOT NULL,
  `tipo` enum('TRANSFERENCIA','IMPOSTO','INVESTIMENTO_CIDADE') NOT NULL,
  `de_morador_id` int(11) DEFAULT NULL,
  `para_morador_id` int(11) DEFAULT NULL,
  `valor` decimal(12,2) NOT NULL,
  `descricao` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Despejando dados para a tabela `transacoes`
--

INSERT INTO `transacoes` (`id`, `tipo`, `de_morador_id`, `para_morador_id`, `valor`, `descricao`, `created_at`) VALUES
(1, 'IMPOSTO', 39, 1, 240.00, 'Imposto 5% (salário)', '2026-01-01 21:10:45'),
(2, 'IMPOSTO', 121, 1, 250.00, 'Imposto 5% (salário)', '2026-01-03 15:27:13'),
(3, 'TRANSFERENCIA', 120, 121, 10000.00, 'Transferência BankEnd', '2026-01-03 15:29:22'),
(4, 'IMPOSTO', 34, 1, 262.50, 'Imposto 5% (salário)', '2026-01-03 19:22:02');

--
-- Índices para tabelas despejadas
--

--
-- Índices de tabela `areas`
--
ALTER TABLE `areas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nome` (`nome`);

--
-- Índices de tabela `estruturas`
--
ALTER TABLE `estruturas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nome` (`nome`),
  ADD KEY `area_id` (`area_id`);

--
-- Índices de tabela `moradores`
--
ALTER TABLE `moradores`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uq_moradores_cpf` (`cpf`),
  ADD KEY `estrutura_id` (`estrutura_id`);

--
-- Índices de tabela `transacoes`
--
ALTER TABLE `transacoes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_trans_de` (`de_morador_id`),
  ADD KEY `fk_trans_para` (`para_morador_id`);

--
-- AUTO_INCREMENT para tabelas despejadas
--

--
-- AUTO_INCREMENT de tabela `areas`
--
ALTER TABLE `areas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT de tabela `estruturas`
--
ALTER TABLE `estruturas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT de tabela `moradores`
--
ALTER TABLE `moradores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=128;

--
-- AUTO_INCREMENT de tabela `transacoes`
--
ALTER TABLE `transacoes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Restrições para tabelas despejadas
--

--
-- Restrições para tabelas `estruturas`
--
ALTER TABLE `estruturas`
  ADD CONSTRAINT `estruturas_ibfk_1` FOREIGN KEY (`area_id`) REFERENCES `areas` (`id`) ON UPDATE CASCADE;

--
-- Restrições para tabelas `moradores`
--
ALTER TABLE `moradores`
  ADD CONSTRAINT `moradores_ibfk_1` FOREIGN KEY (`estrutura_id`) REFERENCES `estruturas` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Restrições para tabelas `transacoes`
--
ALTER TABLE `transacoes`
  ADD CONSTRAINT `fk_trans_de` FOREIGN KEY (`de_morador_id`) REFERENCES `moradores` (`id`),
  ADD CONSTRAINT `fk_trans_para` FOREIGN KEY (`para_morador_id`) REFERENCES `moradores` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
