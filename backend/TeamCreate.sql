-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               11.4.0-MariaDB - mariadb.org binary distribution
-- Server OS:                    Win64
-- HeidiSQL Version:             12.3.0.6589
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for flyershockeyteam
CREATE DATABASE IF NOT EXISTS `flyershockeyteam` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;
USE `flyershockeyteam`;

-- Dumping structure for table flyershockeyteam.players
CREATE TABLE IF NOT EXISTS `players` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `first_name` varchar(50) NOT NULL,
  `last_name` varchar(50) NOT NULL,
  `nickname` varchar(50) DEFAULT NULL,
  `birth_date` date DEFAULT NULL,
  `weight` decimal(5,2) DEFAULT NULL,
  `photo_url` varchar(255) DEFAULT NULL,
  `position` enum('Center','Forward','Defenseman','Goalie') NOT NULL,
  `achievements` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Dumping data for table flyershockeyteam.players: ~6 rows (approximately)
INSERT INTO `players` (`id`, `first_name`, `last_name`, `nickname`, `birth_date`, `weight`, `photo_url`, `position`, `achievements`) VALUES
	(1, 'Sean', 'Couturier', NULL, '1992-12-07', 96.00, 'https://assets.nhle.com/mugs/nhl/20252026/PHI/8476461.png', 'Center', 'Frank J. Selke Trophy winner 2020'),
	(2, 'Matvei', 'Michkov', NULL, '2004-03-05', 78.00, 'https://assets.nhle.com/mugs/nhl/20252026/PHI/8484387.png', 'Forward', NULL),
	(3, 'Travis', 'Konecny', NULL, '1997-03-11', 87.00, 'https://assets.nhle.com/mugs/nhl/20252026/PHI/8478439.png', 'Forward', 'Two-time NHL All-Star'),
	(4, 'Travis', 'Sanheim', NULL, '1996-03-29', 101.00, 'https://assets.nhle.com/mugs/nhl/20252026/PHI/8477948.png', 'Defenseman', 'Barry Ashbee Trophy winner for Flyers'),
	(5, 'Bobby', 'Brink', NULL, '2001-08-07', 76.00, 'https://assets.nhle.com/mugs/nhl/20252026/PHI/8481553.png', 'Defenseman', 'Pelle Lindbergh Memorial Trophy winner 2024–25'),
	(6, 'Samuel', 'Ersson', NULL, '1999-06-04', 87.00, 'https://assets.nhle.com/mugs/nhl/20252026/PHI/8481035.png', 'Goalie', NULL);

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
