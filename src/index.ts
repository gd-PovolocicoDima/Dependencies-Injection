import { createIoCContainer } from './ioc';
import type { Users } from './services/users';
import type { User} from './types';


const renderUsers = async (userService: Users) => {
  const users = await userService.getUsers();

  const listNode = document.getElementById('users-list');

  users.forEach((user: User) => {
    const listItemNode = document.createElement('li');

    listItemNode.innerHTML = user.name;
    listNode.appendChild(listItemNode);
  });
};

const app = () => {
  const config = (window as any).__CONFIG__;
  delete (window as any).__CONFIG__;

  const ioc = createIoCContainer(config.api);

  ioc.resolve('logger').info('Page is loaded.');

  renderUsers(ioc.resolve('users'));
};

window.onload = (event: Event) => {
  app();
};
