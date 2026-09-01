<?php
$viewData = pop($data, "View");
$route = null;
$paths = preg_split("/[\/\\\]/", urldecode(\_::$Address->UrlRoute));
for ($i = count($paths); $i > 0; $i--)
    if (path(\_::$Address->RouteRootDirectory . ($route = join(DIRECTORY_SEPARATOR, array_slice($paths, 0, $i))), null))
        return route($route, $data);
return view(pop($viewData, "ViewName") ?? \_::$Front->DefaultViewName, ["Name" => pop($viewData, "Name") ?? urldecode(\_::$Address->UrlRoute), ...($viewData ?? [])]);