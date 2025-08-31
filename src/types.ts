import * as P from "@prisma/client";

export interface IProduct extends P.Product {
  owner: IUser;
  address: P.Address;
}

export interface IUser extends P.User {
  addresses: P.Address[];
}

export interface IPost extends P.Posts {
  author: P.User;
}
