import { setDefaultOptions } from "date-fns";
import { he } from "date-fns/locale";

setDefaultOptions({
  locale: he,
  weekStartsOn: 0,
});
