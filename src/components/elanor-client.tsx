"use client";

// Elanor declares no client boundaries. Re-export individual components here
// for React Server Components: compound namespaces (such as Layout.Root)
// cannot cross a client reference proxy as nested properties.
import {
  Button,
  ButtonLink,
  Card,
  Container,
  ControlAndLabel,
  Grid,
  Heading,
  InlineCode,
  Input,
  Layout,
  Link,
  Page,
  PageHeader,
  Stack,
  Text,
  TopNavigation,
} from "@earendil-works/elanor-react";

export {
  Button,
  ButtonLink,
  Card,
  Container,
  ControlAndLabel,
  Heading,
  InlineCode,
  Input,
  Link,
  Page,
  Stack,
  Text,
};

export const LayoutRoot = Layout.Root;
export const LayoutHeader = Layout.Header;
export const LayoutBody = Layout.Body;
export const LayoutMain = Layout.Main;
export const LayoutFooter = Layout.Footer;

export const GridRoot = Grid.Root;
export const GridItem = Grid.Item;

export const PageHeaderRoot = PageHeader.Root;
export const PageHeaderRow = PageHeader.Row;
export const PageHeaderTitle = PageHeader.Title;
export const PageHeaderDescription = PageHeader.Description;

export const TopNavigationRoot = TopNavigation.Root;
export const TopNavigationIdentity = TopNavigation.Identity;
export const TopNavigationNavigation = TopNavigation.Navigation;
export const TopNavigationLink = TopNavigation.Link;
export const TopNavigationActions = TopNavigation.Actions;
