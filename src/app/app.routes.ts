import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'splash',
    loadComponent: () => import('./splash/splash.page').then( m => m.SplashPage)
  },
  {
    path: 'log-in',
    loadComponent: () => import('./log-in/log-in.page').then( m => m.LogInPage)
  },
  {
    path: 'onbording',
    loadComponent: () => import('./onbording/onbording.page').then( m => m.OnbordingPage)
  },
  {
    path: 'sign',
    loadComponent: () => import('./sign/sign.page').then( m => m.SignPage)
  },
  {
    path: 'homescreen',
    loadComponent: () => import('./homescreen/homescreen.page').then( m => m.HomescreenPage)
  },
  {
    path: 'product-detail',
    loadComponent: () => import('./product-detail/product-detail.page').then( m => m.ProductDetailPage)
  },
  {
    path: 'explore',
    loadComponent: () => import('./explore/explore.page').then( m => m.ExplorePage)
  },
  {
    path: 'beverages',
    loadComponent: () => import('./beverages/beverages.page').then( m => m.BeveragesPage)
  },
  {
    path: 'search',
    loadComponent: () => import('./search/search.page').then( m => m.SearchPage)
  },
  {
    path: 'mycart',
    loadComponent: () => import('./mycart/mycart.page').then( m => m.MycartPage)
  },
  {
    path: 'favorites',
    loadComponent: () => import('./favorites/favorites.page').then( m => m.FavoritesPage)
  },
  {
    path: 'account',
    loadComponent: () => import('./account/account.page').then( m => m.AccountPage)
  },

];
