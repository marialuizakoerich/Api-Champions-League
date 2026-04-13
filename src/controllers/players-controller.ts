import { Request, Response } from "express";
import {
  createPlayerService,
  deletePlayerService,
  getPlayerByIdService,
  getPlayerService,
  updatePlayerService,
} from "../services/players-service";
import { StatisticsModel } from "../models/statistics.model";

export const getPlayer = async (req: Request, res: Response) => {
  const httpResponse = await getPlayerService();

  res.status(httpResponse.statusCode).json(httpResponse.body);
};

//BUSCAR JOGADO PELO ID
export const getPlayerById = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const httpResponse = await getPlayerByIdService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

//CADASTRAR JOGADOR
export const postPlayer = async (req: Request, res: Response) => {
  const bodyvalue = req.body;
  const httpResponse = await createPlayerService(bodyvalue);

  if (httpResponse) {
    res.status(httpResponse.statusCode).json(httpResponse.body);
  }
};

//DELETAR JOGADOR
export const deletePlayer = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const httpResponse = await deletePlayerService(id);
  res.status(httpResponse.statusCode).json(httpResponse.body);
};

//ATUALIZAR PARCIALMENTE
export const updatePlayer = async (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const bodyValue: StatisticsModel = req.body;
  const httpResponse = await updatePlayerService(id, bodyValue);
   res.status(httpResponse.statusCode).json(httpResponse.body)
};
