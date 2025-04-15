import { networkService } from '../../networking/index';


export function getUserInfo(data: any, url: string) {
    return networkService.request<any>({
      method: 'post',
      url: url,
      data: {
        "user_identify": data.userEmail,
        "user_pwd": data.Password
      }
    });
  }