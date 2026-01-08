import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { getClientCredentialToken } from "../apis/authApi";

const useClientCredentialToken = (): string | undefined => {
    const {data} =  useSuspenseQuery({
        queryKey: ['client-credential-token'],
        queryFn: getClientCredentialToken,
    });

    const clientCredentialToken = data?.access_token;
    return clientCredentialToken;
};

export default useClientCredentialToken;