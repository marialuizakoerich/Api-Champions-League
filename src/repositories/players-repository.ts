import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics.model";

const database: PlayerModel[] = [
  {
    id: 1,
    name: "Erling Haaland",
    club: "Manchester City",
    nationality: "Norwegian",
    position: "ST",
    statistics: {
      overall: 91,
      pace: 89,
      shooting: 93,
      passing: 65,
      dribbling: 80,
      defending: 45,
      physical: 88,
    },
  },
  {
    id: 2,
    name: "Kylian Mbappé",
    club: "Real Madrid",
    nationality: "French",
    position: "ST",
    statistics: {
      overall: 93,
      pace: 97,
      shooting: 89,
      passing: 80,
      dribbling: 92,
      defending: 36,
      physical: 76,
    },
  },
  {
    id: 3,
    name: "Vinicius Jr",
    club: "Real Madrid",
    nationality: "Brazilian",
    position: "LW",
    statistics: {
      overall: 90,
      pace: 95,
      shooting: 83,
      passing: 78,
      dribbling: 93,
      defending: 32,
      physical: 73,
    },
  },
  {
    id: 4,
    name: "Rodri",
    club: "Manchester City",
    nationality: "Spanish",
    position: "CDM",
    statistics: {
      overall: 91,
      pace: 63,
      shooting: 71,
      passing: 88,
      dribbling: 78,
      defending: 87,
      physical: 85,
    },
  },
  {
    id: 5,
    name: "Lamine Yamal",
    club: "Barcelona",
    nationality: "Spanish",
    position: "RW",
    statistics: {
      overall: 87,
      pace: 91,
      shooting: 82,
      passing: 84,
      dribbling: 90,
      defending: 30,
      physical: 63,
    },
  },
  {
    id: 6,
    name: "Kevin De Bruyne",
    club: "Manchester City",
    nationality: "Belgian",
    position: "CAM",
    statistics: {
      overall: 91,
      pace: 76,
      shooting: 82,
      passing: 95,
      dribbling: 86,
      defending: 64,
      physical: 78,
    },
  },
  {
    id: 7,
    name: "Thibaut Courtois",
    club: "Real Madrid",
    nationality: "Belgian",
    position: "GK",
    statistics: {
      overall: 90,
      pace: 52,
      shooting: 30,
      passing: 68,
      dribbling: 40,
      defending: 89,
      physical: 83,
    },
  },
  {
    id: 8,
    name: "Pedri",
    club: "Barcelona",
    nationality: "Spanish",
    position: "CM",
    statistics: {
      overall: 88,
      pace: 75,
      shooting: 74,
      passing: 88,
      dribbling: 89,
      defending: 68,
      physical: 66,
    },
  },
  {
    id: 9,
    name: "Raphinha",
    club: "Barcelona",
    nationality: "Brazilian",
    position: "RW",
    statistics: {
      overall: 86,
      pace: 88,
      shooting: 84,
      passing: 80,
      dribbling: 87,
      defending: 34,
      physical: 70,
    },
  },
  {
    id: 10,
    name: "Harry Kane",
    club: "Bayern Munich",
    nationality: "English",
    position: "ST",
    statistics: {
      overall: 90,
      pace: 70,
      shooting: 92,
      passing: 78,
      dribbling: 79,
      defending: 47,
      physical: 83,
    },
  },
  {
    id: 11,
    name: "Jamal Musiala",
    club: "Bayern Munich",
    nationality: "German",
    position: "CAM",
    statistics: {
      overall: 88,
      pace: 82,
      shooting: 80,
      passing: 83,
      dribbling: 91,
      defending: 52,
      physical: 68,
    },
  },
  {
    id: 12,
    name: "Bukayo Saka",
    club: "Arsenal",
    nationality: "English",
    position: "RW",
    statistics: {
      overall: 88,
      pace: 86,
      shooting: 82,
      passing: 83,
      dribbling: 87,
      defending: 55,
      physical: 68,
    },
  },
  {
    id: 13,
    name: "Declan Rice",
    club: "Arsenal",
    nationality: "English",
    position: "CDM",
    statistics: {
      overall: 86,
      pace: 72,
      shooting: 70,
      passing: 82,
      dribbling: 75,
      defending: 85,
      physical: 84,
    },
  },
  {
    id: 14,
    name: "Federico Valverde",
    club: "Real Madrid",
    nationality: "Uruguayan",
    position: "CM",
    statistics: {
      overall: 87,
      pace: 83,
      shooting: 78,
      passing: 83,
      dribbling: 82,
      defending: 78,
      physical: 84,
    },
  },
  {
    id: 15,
    name: "Marcus Rashford",
    club: "Manchester United",
    nationality: "English",
    position: "LW",
    statistics: {
      overall: 84,
      pace: 92,
      shooting: 80,
      passing: 72,
      dribbling: 85,
      defending: 38,
      physical: 75,
    },
  },
];

export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

export const findPlayerById = async (
  id: number,
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((player) => player.id === id);

  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }
  return false;
};

export const findAndModifyPlayer = async (
  id: number,
  statistics: StatisticsModel,
): Promise<PlayerModel> => {
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex === -1) {
    database[playerIndex].statistics = statistics;
  }
  return database[playerIndex];
};
