import { ApiResponse } from "./apiResponse";
import { ExternalURLs, Followers, Image } from "./commonType";

export interface Artist {
    external_urls?: ExternalURLs;
    followers?: Followers;
    genres?: string[];
    href?: string;
    id?: string;
    images?: Image[];
    name?: string;
    popularity?: number;
    type?: string;
    uri?: string;
}